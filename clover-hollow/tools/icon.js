// Renders the Android launcher icon from the game's own low-poly models:
// a woven basket heaped with produce and a four-leaf clover, over a sky-and-hill backdrop.
// Bundled and run in a headless browser by tools/make-icons.mjs.
import * as THREE from 'three';
import { Builder, vmesh } from '../src/util.js';
import { itemMesh } from '../src/models.js';

const PI = Math.PI;
const SRC = 1024;

function basket() {
  const b = new Builder();
  b.cyl(0.98, 0.74, 0.66, 18, 0xc98a4b, 0, 0.33, 0);
  for (const [y, r] of [[0.16, 0.8], [0.34, 0.87], [0.5, 0.93]]) b.torus(r, 0.035, 4, 24, 0xb2763f, 0, y, 0, PI / 2, 0, 0);
  b.cyl(0.9, 0.9, 0.04, 18, 0x6e4528, 0, 0.62, 0);
  b.torus(0.98, 0.085, 6, 28, 0xa66a3e, 0, 0.66, 0, PI / 2, 0, 0);
  b.torus(0.7, 0.06, 5, 22, 0xa66a3e, 0, 0.72, -0.05, 0, 0, 0);
  return vmesh(b.build());
}

function clover() {
  const b = new Builder();
  b.cyl(0.022, 0.028, 0.5, 5, 0x3f9a48, 0, -0.25, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * PI * 2 + PI / 4;
    const cx = Math.cos(a) * 0.15;
    const cz = Math.sin(a) * 0.15;
    const px = -Math.sin(a) * 0.075;
    const pz = Math.cos(a) * 0.075;
    const col = i % 2 ? 0x45a84a : 0x58bf55;
    b.ball(0.1, 1, col, cx + px, 0, cz + pz, 1, 0.3, 1);
    b.ball(0.1, 1, col, cx - px, 0, cz - pz, 1, 0.3, 1);
    b.ball(0.075, 1, col, Math.cos(a) * 0.08, 0, Math.sin(a) * 0.08, 1, 0.3, 1);
  }
  b.ball(0.035, 1, 0x3f9a48, 0, 0.02, 0);
  return vmesh(b.build());
}

function place(group, obj, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) {
  obj.position.set(x, y, z);
  obj.rotation.set(rx, ry, rz);
  obj.scale.setScalar(s);
  group.add(obj);
  return obj;
}

function shadow() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(30,60,20,0.45)');
  grad.addColorStop(1, 'rgba(30,60,20,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 2.7), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.rotation.x = -PI / 2;
  m.position.y = 0.002;
  return m;
}

function buildScene() {
  const g = new THREE.Group();
  g.add(basket());
  place(g, itemMesh('corn'), -0.5, 1.18, -0.3, 0.25, 0.35, 2.05, 2.1);
  place(g, itemMesh('carrot'), 0.42, 1.05, -0.3, -0.2, -0.35, 1.0, 2.1);
  place(g, itemMesh('pumpkin'), 0.0, 0.6, -0.12, 0, 0.4, 0, 2.2);
  place(g, itemMesh('carrot'), 0.66, 0.82, 0.12, 0.2, -0.7, 0.6, 2.0);
  place(g, itemMesh('tomato'), -0.42, 0.64, 0.38, 0, 0.3, 0, 2.0);
  place(g, itemMesh('tomato'), -0.7, 0.62, 0.06, 0, 1.2, 0, 1.85);
  place(g, itemMesh('apple'), 0.08, 0.64, 0.56, 0, -0.4, 0.1, 2.0);
  place(g, clover(), 0.74, 0.86, 0.72, 1.15, 0, -0.3, 1.75);
  return g;
}

function renderForeground(renderer) {
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb9c9a0, 2.3));
  const sun = new THREE.DirectionalLight(0xffffff, 2.1);
  sun.position.set(2, 5, 4);
  scene.add(sun);
  const obj = buildScene();
  scene.add(obj);
  obj.updateMatrixWorld(true);
  const sphere = new THREE.Box3().setFromObject(obj).getBoundingSphere(new THREE.Sphere());
  scene.add(shadow());
  const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  const yaw = -0.18;
  const pitch = 0.44;
  // The bounding sphere fills `fill` of the frame: the adaptive-icon safe zone is the middle 61%.
  const fill = 0.66;
  const d = sphere.radius / Math.sin(THREE.MathUtils.degToRad(13)) / fill;
  const c = sphere.center;
  cam.position.set(c.x + Math.sin(yaw) * Math.cos(pitch) * d, c.y + Math.sin(pitch) * d, c.z + Math.cos(yaw) * Math.cos(pitch) * d);
  cam.lookAt(c);
  renderer.setClearColor(0x000000, 0);
  renderer.render(scene, cam);
  const out = document.createElement('canvas');
  out.width = out.height = SRC;
  out.getContext('2d').drawImage(renderer.domElement, 0, 0);
  return out;
}

function renderBackground() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = SRC;
  const g = cv.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, SRC);
  sky.addColorStop(0, '#7fcdfb');
  sky.addColorStop(0.62, '#d4f1ff');
  g.fillStyle = sky;
  g.fillRect(0, 0, SRC, SRC);
  const sun = g.createRadialGradient(SRC * 0.5, SRC * 0.42, 0, SRC * 0.5, SRC * 0.42, SRC * 0.42);
  sun.addColorStop(0, 'rgba(255,251,220,0.85)');
  sun.addColorStop(1, 'rgba(255,251,220,0)');
  g.fillStyle = sun;
  g.fillRect(0, 0, SRC, SRC);
  g.fillStyle = 'rgba(255,255,255,0.92)';
  for (const [x, y, s] of [[0.34, 0.3, 0.72], [0.7, 0.25, 0.6]]) {
    for (const [dx, dy, r] of [[-0.05, 0.01, 0.042], [0, -0.012, 0.055], [0.055, 0.008, 0.04]]) {
      g.beginPath();
      g.arc((x + dx * s) * SRC, (y + dy * s) * SRC, r * s * SRC, 0, PI * 2);
      g.fill();
    }
  }
  const hill = (top, color) => {
    g.fillStyle = color;
    g.beginPath();
    g.ellipse(SRC * 0.5, SRC * (top + 0.9), SRC * 1.05, SRC * 0.9, 0, 0, PI * 2);
    g.fill();
  };
  hill(0.6, '#a9e07c');
  hill(0.63, '#86cd5f');
  return cv;
}

function downscale(src, size) {
  let cur = src;
  while (cur.width / 2 >= size) {
    const n = document.createElement('canvas');
    n.width = n.height = cur.width / 2;
    const g = n.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.drawImage(cur, 0, 0, n.width, n.height);
    cur = n;
  }
  const out = document.createElement('canvas');
  out.width = out.height = size;
  const g = out.getContext('2d');
  g.imageSmoothingQuality = 'high';
  g.drawImage(cur, 0, 0, size, size);
  return out;
}

function stack(...layers) {
  const out = document.createElement('canvas');
  out.width = out.height = SRC;
  const g = out.getContext('2d');
  for (const l of layers) g.drawImage(l, 0, 0);
  return out;
}

function silhouette(src) {
  const out = document.createElement('canvas');
  out.width = out.height = SRC;
  const g = out.getContext('2d');
  g.drawImage(src, 0, 0);
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, SRC, SRC);
  return out;
}

// A legacy (pre-Android 8) icon: the visible middle of the adaptive layers, clipped to a shape.
function legacy(full, round) {
  const out = document.createElement('canvas');
  out.width = out.height = SRC;
  const g = out.getContext('2d');
  const m = SRC * (2 / 48);
  const s = SRC - m * 2;
  g.beginPath();
  if (round) g.arc(SRC / 2, SRC / 2, s / 2, 0, PI * 2);
  else g.roundRect(m, m, s, s, s * 0.22);
  g.clip();
  const crop = SRC * (18 / 108);
  g.drawImage(full, crop, crop, SRC - crop * 2, SRC - crop * 2, m, m, s, s);
  return out;
}

// iOS: one opaque square, cropped a little wider than the Android launcher view; iOS rounds the
// corners itself. Returned as raw RGB, because App Store icons must not have an alpha channel.
function iosIcon(full, size) {
  const sq = document.createElement('canvas');
  sq.width = sq.height = SRC;
  const g = sq.getContext('2d');
  g.fillStyle = '#bfe8ff';
  g.fillRect(0, 0, SRC, SRC);
  const crop = SRC * (14 / 108);
  g.drawImage(full, crop, crop, SRC - crop * 2, SRC - crop * 2, 0, 0, SRC, SRC);
  const px = downscale(sq, size).getContext('2d').getImageData(0, 0, size, size).data;
  let bin = '';
  for (let i = 0; i < px.length; i += 4) bin += String.fromCharCode(px[i], px[i + 1], px[i + 2]);
  return { size, rgb: btoa(bin) };
}

window.makeIcons = (iosSizes = []) => {
  const canvas = document.createElement('canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(SRC, SRC, false);
  const fg = renderForeground(renderer);
  const bg = renderBackground();
  const full = stack(bg, fg);
  const mono = silhouette(fg);
  const files = {};
  const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  for (const [name, k] of Object.entries(dens)) {
    const dir = `mipmap-${name}/`;
    files[dir + 'ic_launcher_foreground.png'] = downscale(fg, 108 * k).toDataURL('image/png');
    files[dir + 'ic_launcher_background.png'] = downscale(bg, 108 * k).toDataURL('image/png');
    files[dir + 'ic_launcher_monochrome.png'] = downscale(mono, 108 * k).toDataURL('image/png');
    files[dir + 'ic_launcher.png'] = downscale(legacy(full, false), 48 * k).toDataURL('image/png');
    files[dir + 'ic_launcher_round.png'] = downscale(legacy(full, true), 48 * k).toDataURL('image/png');
  }
  for (const px of iosSizes) files[`ios/${px}`] = iosIcon(full, px);
  // Previews: the full 108dp square, and as a launcher would mask it.
  files['preview/full.png'] = downscale(full, 512).toDataURL('image/png');
  files['preview/round.png'] = downscale(legacy(full, true), 256).toDataURL('image/png');
  return files;
};
