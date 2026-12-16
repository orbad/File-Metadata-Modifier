// Living scenery: wind-blown grass, drifting cloud shadows, shimmering water and passing birds.
// `enhance()` patches a Lambert material with these effects; all patched materials share the
// uniforms in `U`, so one update per frame drives every one of them.
import * as THREE from 'three';
import { G } from './state.js';
import { rand, clamp, lerp } from './util.js';

export const U = {
  uTime: { value: 0 },
  uCloud: { value: 0.3 },
  uDay: { value: 1 },
  uCloudTex: { value: null },
  uPlayer: { value: new THREE.Vector2(0, -4) },
  uSnow: { value: 0 },
  uAutumn: { value: 0 },
  uBloom: { value: 0 },
  uShore: { value: 0 },
};

// Tileable two-octave value noise, used as a slowly scrolling cloud-shadow map.
function cloudTexture() {
  const N = 128;
  const data = new Uint8Array(N * N * 4);
  const grid = (g) => Array.from({ length: g * g }, () => Math.random());
  const octaves = [[6, grid(6), 0.68], [13, grid(13), 0.32]];
  const sample = (g, arr, u, v) => {
    const x = u * g, y = v * g;
    const x0 = Math.floor(x), y0 = Math.floor(y);
    const fx = x - x0, fy = y - y0;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const at = (i, j) => arr[(j % g) * g + (i % g)];
    const a = at(x0, y0), b = at(x0 + 1, y0), c = at(x0, y0 + 1), d = at(x0 + 1, y0 + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      let n = 0;
      for (const [g, arr, w] of octaves) n += sample(g, arr, i / N, j / N) * w;
      const k = (j * N + i) * 4;
      data[k] = data[k + 1] = data[k + 2] = Math.round(clamp(n, 0, 1) * 255);
      data[k + 3] = 255;
    }
  const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
U.uCloudTex.value = cloudTexture();

const GRASS_VERT = `
  vec4 mvPosition = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
    {
      float hk = clamp( position.y * 2.0, 0.0, 1.0 );
      hk *= hk;
      vec2 base = vec2( instanceMatrix[3][0], instanceMatrix[3][2] );
      float gust = sin( base.x * 0.31 + uTime * 1.6 ) + sin( base.y * 0.23 + uTime * 1.05 + base.x * 0.12 );
      vec2 wind = vec2( 0.08 + 0.06 * gust, 0.04 + 0.035 * gust );
      vec2 away = base - uPlayer;
      float pd = max( length( away ), 0.001 );
      float pk = smoothstep( 1.05, 0.15, pd );
      mvPosition.xz += ( wind + away / pd * pk * 0.34 ) * hk;
      mvPosition.y -= pk * hk * 0.16;
    }
  #endif
  mvPosition = modelViewMatrix * mvPosition;
  gl_Position = projectionMatrix * mvPosition;
`;

// Seasons on any scenery: snow settles on upward faces, greens turn to autumn colours
// (more so higher up, so canopies turn first) and spring trees get blossom speckles.
const SEASON_FRAG = `
  {
    vec3 sc = diffuseColor.rgb;
    float green = clamp( ( sc.g - max( sc.r, sc.b ) ) * 6.0, 0.0, 1.0 );
    float hk = smoothstep( 0.05, 1.6, vWorldPos.y );
    float nz = texture( uCloudTex, vWorldPos.xz * 0.11 + vWorldPos.y * 0.07 ).r;
    if ( uAutumn > 0.0 ) {
      vec3 warm = mix( vec3( 0.96, 0.58, 0.18 ), vec3( 0.86, 0.32, 0.2 ), smoothstep( 0.35, 0.7, nz ) );
      warm = mix( warm, vec3( 0.98, 0.8, 0.3 ), smoothstep( 0.62, 0.85, nz ) );
      float lum = dot( sc, vec3( 0.3, 0.55, 0.15 ) );
      float ak = uAutumn * green * mix( 0.45, 1.0, hk );
      diffuseColor.rgb = mix( sc, warm * ( 0.55 + lum * 0.9 ), ak );
    }
    if ( uBloom > 0.0 ) {
      float sp = texture( uCloudTex, vWorldPos.xz * 1.3 + vWorldPos.y * 0.9 ).r;
      float bk = uBloom * green * hk * smoothstep( 0.58, 0.64, sp );
      diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( 1.0, 0.8, 0.88 ), vec3( 1.0, 0.97, 0.97 ), step( 0.75, sp ) ), bk );
    }
    if ( uSnow > 0.0 ) {
      float up = smoothstep( 0.5, 0.92, vWorldN.y );
      // snow drifts in patches on the ground, and settles fully on roofs and branches
      float drift = mix( smoothstep( 0.3, 0.55, nz + ( uSnow - 0.55 ) * 0.6 ), 1.0, smoothstep( 0.15, 0.6, vWorldPos.y ) );
      float sk = clamp( uSnow * up * drift * 1.15, 0.0, 0.96 );
      diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.97, 0.98, 1.0 ), sk );
    }
  }
`;

// Sway for trees: the higher a vertex, the more it moves with the wind.
const SWAY_VERT = `
  {
    vec4 wp0 = modelMatrix * vec4( transformed, 1.0 );
    float hk = max( wp0.y - 0.6, 0.0 );
    hk = hk * hk * 0.012;
    float gust = sin( wp0.x * 0.16 + uTime * 1.1 ) + 0.5 * sin( wp0.z * 0.21 + uTime * 1.9 );
    transformed.x += hk * ( 0.9 + gust );
    transformed.z += hk * 0.45 * gust;
  }
`;

// Waves on the open sea, with a moving swash line on the beach.
const SEA_VERT = `
  {
    vec4 wp0 = modelMatrix * vec4( transformed, 1.0 );
    #ifdef SEA_Z
      float sc0 = wp0.z, sa0 = wp0.x;
    #else
      float sc0 = wp0.x, sa0 = wp0.z;
    #endif
    float far = clamp( ( sc0 - uShore ) / 10.0, 0.0, 1.0 );
    transformed.y += far * ( sin( sc0 * 0.45 - uTime * 1.3 + sa0 * 0.12 ) * 0.12 + sin( sa0 * 0.6 + uTime * 0.8 ) * 0.06 );
  }
`;
const SEA_FRAG = `
  #ifdef SEA_Z
    float seaC = vWorldXZ.y, seaA = vWorldXZ.x;
  #else
    float seaC = vWorldXZ.x, seaA = vWorldXZ.y;
  #endif
  float swash = sin( uTime * 0.85 + seaA * 0.18 ) * 0.45;
  float sd = seaC - uShore - sin( seaA * 0.35 + 1.0 ) * 0.6;
  if ( sd < swash * 0.7 - 0.35 ) discard;
  float depth = clamp( sd / 18.0, 0.0, 1.0 );
  diffuseColor.rgb = mix( vec3( 0.45, 0.88, 0.86 ), vec3( 0.14, 0.47, 0.76 ), sqrt( depth ) );
  float wv = sin( vWorldXZ.x * 1.3 + uTime * 1.1 ) * sin( vWorldXZ.y * 1.7 - uTime * 0.8 )
           + 0.6 * sin( ( vWorldXZ.x - vWorldXZ.y ) * 2.3 + uTime * 1.5 );
  diffuseColor.rgb *= 0.94 + 0.07 * wv;
  float foam = smoothstep( 0.5, 0.0, abs( sd - swash * 0.7 + 0.05 ) ) + 0.45 * smoothstep( 0.3, 0.0, abs( sd - 1.7 - swash * 1.3 ) );
  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 1.0 ), clamp( foam, 0.0, 1.0 ) * 0.8 );
`;

/**
 * Adds drifting cloud shadows to a Lambert material. Options:
 * `grass` (instanced wind and player push), `water` (pond ripples), `season` (snow/autumn/blossom),
 * `sway` (tree tops in the wind), `sea` (waves, depth colour and a swash line).
 */
export function enhance(mat, opts = {}) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    if (opts.sea) sh.uniforms.uShore = { value: opts.shore };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vWorldXZ;\nvarying vec3 vWorldPos;\nvarying vec3 vWorldN;\nuniform float uTime;\nuniform vec2 uPlayer;\nuniform float uShore;')
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
  vec4 wxz = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    wxz = instanceMatrix * wxz;
  #endif
  vWorldPos = ( modelMatrix * wxz ).xyz;
  vWorldXZ = vWorldPos.xz;
  vWorldN = normalize( mat3( modelMatrix ) * objectNormal );`,
      );
    if (opts.grass) sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', GRASS_VERT);
    if (opts.sway) sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + SWAY_VERT);
    if (opts.sea) sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + SEA_VERT);
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec2 vWorldXZ;\nvarying vec3 vWorldPos;\nvarying vec3 vWorldN;\nuniform float uTime;\nuniform float uCloud;\nuniform float uDay;\nuniform sampler2D uCloudTex;\nuniform float uSnow;\nuniform float uAutumn;\nuniform float uBloom;\nuniform float uShore;',
      )
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
  float cloudN = texture( uCloudTex, vWorldXZ * 0.021 + vec2( uTime * 0.0075, uTime * 0.004 ) ).r;
  reflectedLight.directDiffuse *= 1.0 - uCloud * smoothstep( 0.44, 0.7, cloudN );`,
      );
    // Grass blades are lit like the ground on both sides, so no dark back faces.
    if (opts.grass) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n  normal = normalize( vNormal );');
    if (opts.season) sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + SEASON_FRAG);
    if (opts.sea) {
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <color_fragment>', '#include <color_fragment>\n' + SEA_FRAG)
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3( 0.85, 0.95, 1.0 ) * smoothstep( 1.15, 1.45, wv ) * ( 0.1 + 0.35 * uDay );`,
        );
    }
    if (opts.water) {
      sh.fragmentShader = sh.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
  float wv = sin( vWorldXZ.x * 2.3 + uTime * 1.2 ) * sin( vWorldXZ.y * 2.9 - uTime * 0.9 )
           + 0.6 * sin( ( vWorldXZ.x - vWorldXZ.y ) * 4.1 + uTime * 1.7 );
  diffuseColor.rgb *= 0.93 + 0.09 * wv;`,
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3( 0.85, 0.95, 1.0 ) * smoothstep( 1.12, 1.42, wv ) * ( 0.12 + 0.4 * uDay );`,
        );
    }
  };
  if (opts.seaZ) mat.defines = Object.assign(mat.defines || {}, { SEA_Z: '' });
  const key = ['grass', 'water', 'season', 'sway', 'sea', 'seaZ'].filter((k) => opts[k]).join('-');
  mat.customProgramCacheKey = () => 'nature-' + key;
  mat.needsUpdate = true;
  return mat;
}

// ---------- Grass ----------
function tuftGeometry(cBase = 0x67a845, cTip = 0xa6dc78) {
  const pos = [], col = [], nor = [];
  const base = new THREE.Color(cBase), tip = new THREE.Color(cTip), c = new THREE.Color();
  for (let b = 0; b < 3; b++) {
    const a = (b / 3) * Math.PI * 2 + rand(-0.4, 0.4);
    const ca = Math.cos(a), sa = Math.sin(a);
    const ox = ca * 0.05, oz = sa * 0.05;
    const w = 0.075, h = rand(0.26, 0.42), lean = rand(0.04, 0.1);
    const px = -sa * w, pz = ca * w;
    const v = [
      [ox - px, 0, oz - pz, 0],
      [ox + px, 0, oz + pz, 0],
      [ox - px * 0.6 + ca * lean * 0.5, h * 0.55, oz - pz * 0.6 + sa * lean * 0.5, 0.55],
      [ox + px * 0.6 + ca * lean * 0.5, h * 0.55, oz + pz * 0.6 + sa * lean * 0.5, 0.55],
      [ox + ca * lean * 1.3, h, oz + sa * lean * 1.3, 1],
    ];
    for (const t of [[0, 1, 3], [0, 3, 2], [2, 3, 4]])
      for (const i of t) {
        const [x, y, z, k] = v[i];
        pos.push(x, y, z);
        nor.push(0, 1, 0);
        c.copy(base).lerp(tip, k);
        col.push(c.r, c.g, c.b);
      }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}

/** Scatters wind-blown grass tufts over open ground. `isFree(x, z)` rejects paths, plots and buildings. */
const GRASS = {
  meadow: [0x67a845, 0xa6dc78, 1],
  coast: [0x5e9f45, 0xb2dc7a, 0.8],
  alpine: [0x5f8a62, 0xb9d2b4, 0.45],
  autumn: [0x8a9a3f, 0xd8c060, 0.85],
  station: [0x7a9a4a, 0xc8d890, 0.7],
  lumina: [0x5a5ab8, 0xb8a8ff, 0.8],
  bubble: [0x3fb08a, 0x9ff0d0, 0.35],
  crystal: [0x5a9a8a, 0xa8e0d0, 0.3],
};
export function buildGrass(scene, isFree, avoid = [], biome = 'meadow') {
  const [gBase, gTip, dens] = GRASS[biome] || GRASS.meadow;
  const spots = [];
  const ok = (x, z) => {
    if (!isFree(x, z)) return false;
    for (const [ax, az, r] of avoid) if ((x - ax) ** 2 + (z - az) ** 2 < r * r) return false;
    return true;
  };
  // Half the tufts gather in soft clumps, the rest spread evenly.
  for (let i = 0; i < 4000 && spots.length < 2700 * dens; i++) {
    const cx = rand(-21.7, 21.7), cz = rand(-31.7, 4.1);
    if (!ok(cx, cz)) continue;
    const n = 5 + Math.floor(Math.random() * 9);
    for (let k = 0; k < n; k++) {
      const a = rand(0, Math.PI * 2), r = Math.sqrt(Math.random()) * 1.1;
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      if (ok(x, z)) spots.push([x, z]);
    }
  }
  for (let i = 0; i < 26000 && spots.length < 5400 * dens; i++) {
    const x = rand(-21.7, 21.7), z = rand(-31.7, 4.1);
    if (ok(x, z)) spots.push([x, z]);
  }
  for (let i = 0; i < 6000 && spots.length < 6600 * dens; i++) {
    const x = rand(-34, 34), z = rand(-42, 4);
    if (Math.abs(x) < 22.2 && z > -32.2) continue;
    if (biome === 'coast' && x > 16) continue;
    spots.push([x, z]);
  }
  if (biome !== 'coast') for (let i = 0; i < 900 * dens; i++) spots.push([rand(-40, 40), rand(11.2, 20)]);
  const mat = enhance(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { grass: true, season: true });
  const mesh = new THREE.InstancedMesh(tuftGeometry(gBase, gTip), mat, spots.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  const e = new THREE.Euler(), c = new THREE.Color();
  spots.forEach(([x, z], i) => {
    const k = rand(0.75, 1.25);
    m.compose(p.set(x, 0, z), q.setFromEuler(e.set(0, rand(0, Math.PI * 2), 0)), s.set(k, k * rand(0.8, 1.2), k));
    mesh.setMatrixAt(i, m);
    const t = Math.random();
    if (t < 0.07) c.setRGB(1.06, 1.03, 0.8);
    else c.setScalar(rand(0.86, 1.02));
    mesh.setColorAt(i, c);
  });
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  scene.add(mesh);
  G.grass = mesh;
  return mesh;
}

// ---------- Water ----------
/** A rippling water surface: an ellipse of radius r (x stretched by sx) at height y. */
export function waterSurface(r, y, sx = 1, segs = 28) {
  const geo = new THREE.CircleGeometry(r, segs);
  geo.rotateX(-Math.PI / 2);
  geo.scale(sx, 1, 1);
  geo.translate(0, y, 0);
  const mesh = new THREE.Mesh(geo, waterMat());
  mesh.receiveShadow = true;
  return mesh;
}
let _waterMat = null;
function waterMat() {
  if (!_waterMat) _waterMat = enhance(new THREE.MeshLambertMaterial({ color: 0x5fc0e6 }), { water: true });
  return _waterMat;
}

/** The open sea east of the beach: a wide plane whose near edge is cut by the swash line. */
export function seaSurface({ shore, axis = 'x', x0, x1, z0, z1 }) {
  const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0, 60, 50);
  geo.rotateX(-Math.PI / 2);
  geo.translate((x0 + x1) / 2, 0.03, (z0 + z1) / 2);
  const mesh = new THREE.Mesh(geo, enhance(new THREE.MeshLambertMaterial({ color: 0xffffff }), { sea: true, shore, seaZ: axis === 'z' }));
  mesh.receiveShadow = true;
  return mesh;
}

// ---------- Weather: drifting leaves, petals or snow ----------
const WEATHER = {
  leaves: { n: 90, cols: [0xe8662f, 0xf6a531, 0xc9452e, 0xf2c84b], fall: 0.9, size: 0.16 },
  petals: { n: 70, cols: [0xffc4d6, 0xffe0ea, 0xffffff], fall: 0.55, size: 0.11 },
  snow: { n: 260, cols: [0xffffff, 0xf2f7ff], fall: 1.1, size: 0.07 },
  // off-world: glowing spores and bubbles drift up, crystal glitter sparkles down
  spores: { n: 130, cols: [0x9af0ff, 0xf7c8f0, 0xfff0a0, 0xc8b8ff], fall: -0.35, size: 0.08, rise: true },
  bubbles: { n: 90, cols: [0xffe0f0, 0xd8f4ff, 0xffffff], fall: -0.5, size: 0.14, rise: true },
  glitter: { n: 150, cols: [0x9ff8f0, 0xe0d0ff, 0xfff3c0, 0xffffff], fall: 0.25, size: 0.06 },
};
class Weather {
  constructor(scene) {
    const geo = new THREE.PlaneGeometry(1, 0.7);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.95, depthWrite: false });
    this.max = 260;
    this.mesh = new THREE.InstancedMesh(geo, mat, this.max);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.p = [];
    for (let i = 0; i < this.max; i++) this.p.push({ x: 0, y: -1, z: 0, ph: rand(0, 6), sp: rand(0.7, 1.3), rx: rand(0, 6), ry: rand(0, 6) });
    scene.add(this.mesh);
    this.kind = null;
    this.amount = 0;
    this.m = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.e = new THREE.Euler();
    this.s = new THREE.Vector3();
    this.v = new THREE.Vector3();
    this.c = new THREE.Color();
  }
  set(kind) {
    if (kind === this.kind) return;
    this.kind = kind;
    if (!kind) {
      this.mesh.count = 0;
      return;
    }
    const W = WEATHER[kind];
    for (let i = 0; i < this.max; i++) {
      this.mesh.setColorAt(i, this.c.set(W.cols[i % W.cols.length]));
      this.p[i].y = -1;
    }
    this.mesh.instanceColor.needsUpdate = true;
  }
  update(dt, amount) {
    if (!this.kind) return;
    const W = WEATHER[this.kind];
    const n = Math.round(W.n * amount);
    this.mesh.count = n;
    if (!n) return;
    const cx = G.camTarget.x, cz = G.camTarget.z;
    const t = G.time;
    for (let i = 0; i < n; i++) {
      const p = this.p[i];
      if (p.y < 0 || p.y > 9.5 || Math.abs(p.x - cx) > 20 || Math.abs(p.z - cz) > 17) {
        p.x = cx + rand(-19, 19);
        p.z = cz + rand(-16, 12);
        p.y = p.y < -0.5 ? rand(0.5, 9) : W.rise ? rand(0, 1) : rand(7, 9);
      }
      const sway = Math.sin(t * 1.3 * p.sp + p.ph);
      p.y -= W.fall * p.sp * dt;
      p.x += (0.35 + sway * 0.5) * dt;
      p.z += Math.cos(t * 0.9 + p.ph) * 0.25 * dt;
      p.rx += dt * 2.1 * p.sp;
      p.ry += dt * 1.4;
      const s = W.size * (this.kind === 'snow' || W.rise ? 1 : 0.8 + 0.4 * Math.abs(sway)) * (this.kind === 'glitter' ? 0.6 + 0.6 * Math.abs(Math.sin(t * 5 + p.ph)) : 1);
      this.q.setFromEuler(this.e.set(p.rx, p.ry, sway));
      this.m.compose(this.v.set(p.x, p.y, p.z), this.q, this.s.set(s, s, s));
      this.mesh.setMatrixAt(i, this.m);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
let weather = null;
export function buildWeather(scene) {
  weather = new Weather(scene);
}

// What each biome looks like in each season: snow, autumn, blossom, drifting particles.
const LOOKS = {
  meadow: [
    { bloom: 1, fx: 'petals', sky: 0xd9ecff },
    { fx: null, sky: 0xbfe8ff },
    { autumn: 0.85, fx: 'leaves', sky: 0xf2dcc2 },
    { snow: 0.8, fx: 'snow', sky: 0xdfe9f5 },
  ],
  coast: [{ bloom: 0.6, fx: 'petals' }, { fx: null }, { autumn: 0.25, fx: null }, { fx: null, sky: 0xcfe6f5 }],
  alpine: [
    { snow: 0.5, bloom: 0.4, fx: null },
    { snow: 0.42, fx: null },
    { snow: 0.62, autumn: 0.35, fx: 'snow' },
    { snow: 0.9, fx: 'snow', sky: 0xe6eef8 },
  ],
  station: [
    { bloom: 0.6, fx: 'petals' },
    { fx: null },
    { autumn: 0.5, fx: 'leaves', sky: 0xf2dcc2 },
    { snow: 0.55, fx: 'snow', sky: 0xdfe9f5 },
  ],
  lumina: [{ bloom: 0.35, fx: 'spores' }, { fx: 'spores' }, { fx: 'spores', sky: 0xd8b0e8 }, { fx: 'spores', sky: 0xb8b8f0 }],
  bubble: [{ fx: 'bubbles' }, { fx: 'bubbles' }, { fx: 'bubbles', sky: 0xffd8c8 }, { fx: 'bubbles', sky: 0xe8d8f8 }],
  crystal: [{ fx: 'glitter' }, { fx: 'glitter', sky: 0xb8f0e8 }, { fx: 'glitter', sky: 0xf0e0c0 }, { fx: 'glitter', sky: 0xc8d8f0 }],
  autumn: [
    { autumn: 0.55, bloom: 0.3, fx: 'leaves' },
    { autumn: 0.65, fx: 'leaves' },
    { autumn: 0.95, fx: 'leaves', sky: 0xf6d8b4 },
    { autumn: 0.7, snow: 0.4, fx: 'snow', sky: 0xe8e4ea },
  ],
};
const _sky = new THREE.Color();
/** Eases the season look towards `look` (for the given biome and season index). `instant` snaps. */
export function updateWeather(dt, biome, seasonIdx, instant = false) {
  const L = (LOOKS[biome] || LOOKS.meadow)[seasonIdx] || {};
  const k = instant ? 1 : 1 - Math.exp(-dt * 0.4);
  U.uSnow.value += ((L.snow || 0) - U.uSnow.value) * k;
  U.uAutumn.value += ((L.autumn || 0) - U.uAutumn.value) * k;
  U.uBloom.value += ((L.bloom || 0) - U.uBloom.value) * k;
  G.snowy = U.uSnow.value > 0.5;
  if (L.sky) G.seasonSky = (G.seasonSky || new THREE.Color(L.sky)).lerp(_sky.set(L.sky), k);
  else G.seasonSky = null;
  if (weather) {
    weather.set(L.fx || null);
    weather.amount = weather.amount || 0;
    const want = L.fx ? (G.night > 0.5 && (L.fx === 'petals' || L.fx === 'leaves') ? 0.4 : 1) : 0;
    weather.amount += (want - weather.amount) * (instant ? 1 : 1 - Math.exp(-dt * 0.5));
    weather.update(dt, weather.amount);
  }
}

// ---------- Birds ----------
class Flock {
  constructor(scene) {
    const body = new THREE.SphereGeometry(0.13, 6, 4);
    body.scale(0.8, 0.7, 1.9);
    const wing = new THREE.BufferGeometry();
    wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.15, 0.34, 0, 0.04, 0, 0, -0.12, 0.34, 0, 0.04, 0.66, 0, -0.16, 0, 0, -0.12], 3));
    wing.computeVertexNormals();
    const mat = new THREE.MeshLambertMaterial({ color: 0xe9e6de, side: THREE.DoubleSide });
    const dark = new THREE.MeshLambertMaterial({ color: 0x5b5f73 });
    this.group = new THREE.Group();
    this.birds = [];
    for (let i = 0; i < 5; i++) {
      const g = new THREE.Group();
      const b = new THREE.Mesh(body, dark);
      const l = new THREE.Mesh(wing, mat);
      const r = new THREE.Mesh(wing, mat);
      r.scale.x = -1;
      for (const m of [b, l, r]) m.castShadow = true;
      g.add(b, l, r);
      const side = i === 0 ? 0 : i % 2 ? 1 : -1;
      const row = Math.ceil(i / 2);
      g.userData = { l, r, ox: side * row * 1.1, oz: -row * 1.0, oy: rand(-0.3, 0.3), ph: rand(0, 6) };
      this.group.add(g);
      this.birds.push(g);
    }
    this.group.visible = false;
    scene.add(this.group);
    this.wait = rand(18, 30);
  }
  update(dt) {
    if (!this.group.visible) {
      this.wait -= dt;
      if (this.wait > 0 || G.night > 0.3 || !G.started) return;
      const dir = Math.random() < 0.5 ? 1 : -1;
      this.dir = dir;
      this.group.position.set(G.camTarget.x - dir * 34, rand(7.5, 9.5), G.camTarget.z + rand(-12, 2));
      this.group.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      this.group.visible = true;
      this.speed = rand(5, 6.5);
      this.chirped = false;
      return;
    }
    this.group.position.x += this.dir * this.speed * dt;
    this.group.position.z += Math.sin(G.time * 0.4) * dt * 0.6;
    for (const b of this.birds) {
      const u = b.userData;
      const glide = Math.sin(G.time * 0.7 + u.ph) > 0.55;
      const f = glide ? 0.12 : Math.sin(G.time * 11 + u.ph) * 0.75;
      u.l.rotation.z = f;
      u.r.rotation.z = -f;
      b.position.set(u.ox, u.oy + Math.sin(G.time * 2 + u.ph) * 0.12, u.oz);
    }
    const dx = this.group.position.x - G.camTarget.x;
    if (!this.chirped && Math.abs(dx) < 6) {
      this.chirped = true;
      G.audio.chirp();
    }
    if (dx * this.dir > 36) {
      this.group.visible = false;
      this.wait = rand(45, 90);
    }
  }
}

let flock = null;
export function buildBirds(scene) {
  flock = new Flock(scene);
  G.flock = flock;
  G.natureU = U;
}

export function updateNature(dt) {
  U.uTime.value = G.time;
  if (G.player) U.uPlayer.value.set(G.player.pos.x, G.player.pos.z);
  const day = 1 - (G.night || 0);
  U.uDay.value = day;
  U.uCloud.value = lerp(0.12, 0.36, day) + (G.rainK || 0) * 0.2;
  if (flock) flock.update(dt);
}
