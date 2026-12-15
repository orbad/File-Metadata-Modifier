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

/**
 * Adds drifting cloud shadows to a Lambert material, plus optional wind sway for
 * instanced grass (`grass`) or a rippling, glinting surface (`water`).
 */
export function enhance(mat, opts = {}) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vWorldXZ;\nuniform float uTime;\nuniform vec2 uPlayer;')
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
  vec4 wxz = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    wxz = instanceMatrix * wxz;
  #endif
  vWorldXZ = ( modelMatrix * wxz ).xz;`,
      );
    if (opts.grass) sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', GRASS_VERT);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vWorldXZ;\nuniform float uTime;\nuniform float uCloud;\nuniform float uDay;\nuniform sampler2D uCloudTex;')
      .replace(
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
  float cloudN = texture( uCloudTex, vWorldXZ * 0.021 + vec2( uTime * 0.0075, uTime * 0.004 ) ).r;
  reflectedLight.directDiffuse *= 1.0 - uCloud * smoothstep( 0.44, 0.7, cloudN );`,
      );
    // Grass blades are lit like the ground on both sides, so no dark back faces.
    if (opts.grass) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n  normal = normalize( vNormal );');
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
  mat.customProgramCacheKey = () => 'nature' + (opts.grass ? '-grass' : '') + (opts.water ? '-water' : '');
  mat.needsUpdate = true;
  return mat;
}

// ---------- Grass ----------
function tuftGeometry() {
  const pos = [], col = [], nor = [];
  const base = new THREE.Color(0x67a845), tip = new THREE.Color(0xa6dc78), c = new THREE.Color();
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
export function buildGrass(scene, isFree, avoid = []) {
  const spots = [];
  const ok = (x, z) => {
    if (!isFree(x, z)) return false;
    for (const [ax, az, r] of avoid) if ((x - ax) ** 2 + (z - az) ** 2 < r * r) return false;
    return true;
  };
  // Half the tufts gather in soft clumps, the rest spread evenly.
  for (let i = 0; i < 4000 && spots.length < 2700; i++) {
    const cx = rand(-21.7, 21.7), cz = rand(-31.7, 4.1);
    if (!ok(cx, cz)) continue;
    const n = 5 + Math.floor(Math.random() * 9);
    for (let k = 0; k < n; k++) {
      const a = rand(0, Math.PI * 2), r = Math.sqrt(Math.random()) * 1.1;
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      if (ok(x, z)) spots.push([x, z]);
    }
  }
  for (let i = 0; i < 26000 && spots.length < 5400; i++) {
    const x = rand(-21.7, 21.7), z = rand(-31.7, 4.1);
    if (ok(x, z)) spots.push([x, z]);
  }
  for (let i = 0; i < 6000 && spots.length < 6600; i++) {
    const x = rand(-34, 34), z = rand(-42, 4);
    if (Math.abs(x) < 22.2 && z > -32.2) continue;
    spots.push([x, z]);
  }
  for (let i = 0; i < 900; i++) spots.push([rand(-40, 40), rand(11.2, 20)]);
  const mat = enhance(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { grass: true });
  const mesh = new THREE.InstancedMesh(tuftGeometry(), mat, spots.length);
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
