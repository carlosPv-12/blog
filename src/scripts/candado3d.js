// Candado laminado en 3D, dibujado al momento. Coordenadas con Z hacia arriba.
import {
  NeutralToneMapping, Box3, BufferGeometry, CanvasTexture, CircleGeometry, Curve, DirectionalLight,
  ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, PCFShadowMap,
  PerspectiveCamera, PlaneGeometry, PMREMGenerator, RepeatWrapping, Scene, ShadowMaterial, Shape, Path,
  SphereGeometry, SRGBColorSpace, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const NP = 8, TH = 0.185, BH = NP * TH, LEG = 0.56, RL = 0.135, RC = 0.30, CL = 1.02, TOPE = 0.74;
const RIV = [[0.8, 0.33], [-0.8, 0.33], [0.8, -0.33], [-0.8, -0.33]];
const PZ = [0, 1, 2, 3, 4].map((k) => -0.36 + 0.18 * k);
const KL = [0.2, 0.13, 0.24, 0.16, 0.21];

const lim = (x) => Math.min(1, Math.max(0, x));
const ss = (t, a, b) => { const x = lim((t - a) / (b - a)); return x * x * x * (x * (6 * x - 15) + 10); };

// Vetas de metal cepillado, para que los reflejos no sean de plástico.
function vetas() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = 'rgb(215,215,215)'; g.fillRect(0, 0, 256, 256);
  let s = 7; const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 1400; i++) {
    const v = 165 + azar() * 90 | 0;
    g.fillStyle = `rgba(${v},${v},${v},.55)`;
    g.fillRect(azar() * 256 - 40, azar() * 256, 30 + azar() * 150, 0.6 + azar());
  }
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(0.8, 2.4); t.anisotropy = 8;
  return t;
}

function mancha() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(30,24,14,.5)'); r.addColorStop(0.55, 'rgba(30,24,14,.22)'); r.addColorStop(1, 'rgba(30,24,14,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}

function metal(rgb, rough, mapa) {
  const m = new MeshStandardMaterial({ metalness: 1, roughness: rough, roughnessMap: mapa ?? null, envMapIntensity: 0.95 });
  m.color.setRGB(...rgb);
  return m;
}

function contorno(w, d, r) {
  const s = new Shape();
  s.moveTo(w / 2 - r, -d / 2);
  s.absarc(w / 2 - r, -d / 2 + r, r, -Math.PI / 2, 0);
  s.absarc(w / 2 - r, d / 2 - r, r, 0, Math.PI / 2);
  s.absarc(-w / 2 + r, d / 2 - r, r, Math.PI / 2, Math.PI);
  s.absarc(-w / 2 + r, -d / 2 + r, r, Math.PI, Math.PI * 1.5);
  s.closePath();
  return s;
}
const agujero = (x, y, r) => new Path().absarc(x, y, r, 0, Math.PI * 2, true);

function extruye(forma, alto, bisel) {
  const g = new ExtrudeGeometry(forma, { depth: alto - bisel * 2, bevelEnabled: true, bevelThickness: bisel, bevelSize: bisel, bevelOffset: -bisel, bevelSegments: 4, curveSegments: 28 });
  g.translate(0, 0, -(alto - bisel * 2) / 2);
  return g;
}

// Barra redonda con los cantos suavizados, tumbada sobre Z.
function barra(r, h, b, seg = 40) {
  const p = [new Vector2(0.0001, -h / 2)];
  for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + (Math.PI / 2) * i / 6; p.push(new Vector2(r - b + Math.cos(a) * b, -h / 2 + b + Math.sin(a) * b)); }
  for (let i = 0; i <= 6; i++) { const a = (Math.PI / 2) * i / 6; p.push(new Vector2(r - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b)); }
  p.push(new Vector2(0.0001, h / 2));
  const g = new LatheGeometry(p, seg); g.rotateX(Math.PI / 2);
  return g;
}

class Arco extends Curve {
  getPoint(t, out = new Vector3()) {
    const izq = TOPE + 0.82, der = TOPE + 0.4, medio = Math.PI * LEG, total = izq + medio + der, s = t * total;
    if (s < izq) return out.set(-LEG, 0, -0.82 + s);
    if (s < izq + medio) { const a = ((s - izq) / medio) * Math.PI; return out.set(-LEG * Math.cos(a), 0, TOPE + LEG * 1.02 * Math.sin(a)); }
    return out.set(LEG, 0, TOPE - (s - izq - medio));
  }
}
class Muelle extends Curve {
  getPoint(t, out = new Vector3()) { const a = t * Math.PI * 14; return out.set(0.3 * t, 0.043 * Math.cos(a), 0.043 * Math.sin(a)); }
}

export function montar(caja, { quieto = false, alCambiar = () => {} } = {}) {
  const render = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  render.toneMapping = NeutralToneMapping;
  render.toneMappingExposure = 0.98;
  render.outputColorSpace = SRGBColorSpace;
  render.shadowMap.enabled = true;
  render.shadowMap.type = PCFShadowMap;
  const lienzo = render.domElement;
  lienzo.setAttribute('aria-hidden', 'true');
  caja.append(lienzo);

  const escena = new Scene();
  const pm = new PMREMGenerator(render);
  escena.environment = pm.fromScene(new RoomEnvironment(), 0.02).texture;
  escena.environmentRotation.set(Math.PI / 2, 0, 0.6);
  pm.dispose();

  const camara = new PerspectiveCamera(22, 1, 0.1, 100);
  camara.up.set(0, 0, 1);

  const sol = new DirectionalLight(0xffe6c4, 2.6);
  sol.position.set(-5, -4, 7);
  sol.castShadow = true;
  const lado = matchMedia('(pointer: coarse)').matches ? 1024 : 2048;
  sol.shadow.mapSize.set(lado, lado);
  sol.shadow.radius = lado / 228;
  sol.shadow.bias = -0.0004;
  sol.shadow.normalBias = 0.02;
  Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 6, bottom: -4, near: 1, far: 22 });
  escena.add(sol);
  const relleno = new DirectionalLight(0xcfdcff, 0.7);
  relleno.position.set(5, -2, 2);
  escena.add(relleno);

  const mapa = vetas();
  const LATON = metal([0.66, 0.36, 0.075], 0.38, mapa);
  const LATON2 = metal([0.80, 0.48, 0.13], 0.28, mapa);
  const ACERO = metal([0.44, 0.45, 0.47], 0.26, mapa);
  const HUECO = new MeshStandardMaterial({ color: 0x17130c, roughness: 0.8, metalness: 0.4 });

  const malla = (g, m, padre) => { const o = new Mesh(g, m); o.castShadow = o.receiveShadow = true; padre.add(o); return o; };
  const grupo = new Group(); escena.add(grupo);

  const laminas = [];
  for (let i = 0; i < NP; i++) {
    const f = contorno(2.02, 1.02, 0.3);
    for (const [x, y] of RIV) f.holes.push(agujero(x, y, 0.066));
    if (i >= 2) for (const x of [-LEG, LEG]) f.holes.push(agujero(x, 0, RL + 0.022));
    if (i <= 5) f.holes.push(agujero(0, 0, RC + 0.02));
    laminas.push(malla(extruye(f, TH - 0.012, 0.02), LATON, grupo));
  }

  const arco = new Group(); grupo.add(arco);
  malla(new TubeGeometry(new Arco(), 160, RL, 40), ACERO, arco);
  for (const [x, z] of [[-LEG, -0.82], [LEG, -0.4]]) malla(barra(RL, 0.03, 0.012), ACERO, arco).position.set(x, 0, z);
  // muescas donde agarra el cierre
  for (const [x, z] of [[-LEG + 0.075, -0.52], [LEG - 0.075, -0.2]]) {
    const n = malla(new SphereGeometry(0.075, 20, 14), HUECO, arco);
    n.position.set(x, 0, z); n.scale.set(0.9, 1.5, 1);
  }

  const bombin = new Group(); grupo.add(bombin);
  malla(barra(RC, CL, 0.03, 72), LATON2, bombin);
  const ranura = malla(new PlaneGeometry(0.07, 0.3), HUECO, bombin); ranura.position.set(0, -0.04, CL / 2 + 0.002);
  for (const z of PZ) {
    const h = malla(new CircleGeometry(0.062, 28), HUECO, bombin);
    h.rotation.y = Math.PI / 2; h.position.set(RC + 0.002, 0, z);
  }

  const gPin = new Muelle();
  const pines = PZ.map((z, k) => {
    const a = malla(barra(0.055, KL[k], 0.022), LATON2, grupo);
    const d = malla(barra(0.055, 0.15, 0.012), ACERO, grupo);
    a.rotation.y = d.rotation.y = Math.PI / 2;
    const m = malla(new TubeGeometry(gPin, 160, 0.015, 8), ACERO, grupo);
    return { a, d, m, z, L: KL[k], k };
  });
  const remaches = RIV.map(([x, y]) => ({ o: malla(barra(0.06, BH + 0.03, 0.02), ACERO, grupo), x, y }));

  // la llave, sobre la mesa
  const llave = new Group(); escena.add(llave);
  const ACERO_LLAVE = ACERO.clone(); ACERO_LLAVE.transparent = true;
  const hoja = new Shape();
  hoja.moveTo(0, -0.115); hoja.lineTo(1.02, -0.115); hoja.lineTo(1.12, -0.03); hoja.lineTo(1.05, 0.05);
  let xs = 0.98;
  for (const p of [0.055, 0, 0.085, 0.02, 0.065]) { hoja.lineTo(xs, 0.115 - p); hoja.lineTo(xs - 0.06, 0.115 - p); hoja.lineTo(xs - 0.115, 0.115); xs -= 0.17; }
  hoja.lineTo(0, 0.115); hoja.closePath();
  malla(extruye(hoja, 0.05, 0.008), ACERO_LLAVE, llave);
  const cabeza = new Shape().absellipse(-0.27, 0, 0.33, 0.4, 0, Math.PI * 2);
  cabeza.holes.push(agujero(-0.43, 0, 0.11));
  malla(extruye(cabeza, 0.07, 0.016), ACERO_LLAVE, llave);
  llave.position.set(1.72, -0.95, 0.036);
  llave.rotation.z = (152 * Math.PI) / 180;

  // suelo: solo recoge sombras, el fondo lo pone la página
  const suelo = new Mesh(new PlaneGeometry(40, 40), new ShadowMaterial({ opacity: 0.15 }));
  suelo.receiveShadow = true; escena.add(suelo);
  const contacto = new Mesh(new PlaneGeometry(3.4, 2.2), new MeshBasicMaterial({ map: mancha(), transparent: true, depthWrite: false }));
  contacto.position.z = 0.004; escena.add(contacto);

  // u: 0 = cerrado, 1 = desmontado
  function postura(u) {
    const salta = ss(u, 0, 0.24), sube = ss(u, 0.08, 0.55), sep = ss(u, 0.2, 0.8), pin = ss(u, 0.52, 1);
    grupo.position.z = 0.012 + 0.82 * sube;
    const base = TH / 2;
    laminas.forEach((p, i) => {
      let z = base + i * TH;
      if (i < 4) z -= sep * (0.4 + (3 - i) * 0.115); else z += sep * (0.5 + (i - 4) * 0.125);
      p.position.z = z;
      p.rotation.z = sep * ((i - 3.5) * 1.6 * Math.PI) / 180;
    });
    arco.position.z = BH + 0.26 * salta + sep * 1.16;
    bombin.position.z = CL / 2 + 0.01 + sep * 0.215;
    for (const r of remaches) { r.o.position.set(r.x, r.y, BH / 2 - sep * 2.2); r.o.visible = sep < 0.62; }
    for (const p of pines) {
      const q = ss(pin, 0.08 * p.k, 0.6 + 0.08 * p.k), z = bombin.position.z + p.z;
      p.a.position.set(0.04 + p.L / 2 + q * 0.5, 0, z);
      p.d.position.set(0.04 + p.L + 0.075 + q * 0.84, 0, z);
      p.m.position.set(0.04 + p.L + 0.15 + q * 1.06, 0, z);
      p.m.scale.x = 0.45 + 0.55 * q;
      p.a.visible = p.d.visible = p.m.visible = sep > 0.02;
    }
    contacto.material.opacity = 1 - 0.75 * sube;
  }

  // Encuadre: la cámara se calcula para que no se corte nada en ninguna pantalla.
  const EL = (11 * Math.PI) / 180;
  const frente = new Vector3(0, Math.cos(EL), -Math.sin(EL));
  const derecha = new Vector3(1, 0, 0);
  const arriba = new Vector3().crossVectors(derecha, frente);
  let marcos = null;
  function encuadre(u, aspecto, conLlave) {
    postura(u);
    grupo.rotation.z = -0.3;
    grupo.updateMatrixWorld(true);
    llave.updateMatrixWorld(true);
    const caja3 = new Box3();
    grupo.traverse((o) => { if (o.isMesh && o.visible && o.parent.visible) caja3.expandByObject(o); });
    if (conLlave && u === 0) caja3.expandByObject(llave);
    if (u === 0) caja3.expandByPoint(new Vector3(0, 0, 0));
    const c = caja3.getCenter(new Vector3());
    const tv = Math.tan((camara.fov * Math.PI) / 360), th = tv * aspecto;
    let d = 0;
    const r = new Vector3();
    for (let i = 0; i < 8; i++) {
      r.set(i & 1 ? caja3.max.x : caja3.min.x, i & 2 ? caja3.max.y : caja3.min.y, i & 4 ? caja3.max.z : caja3.min.z).sub(c);
      const z = r.dot(frente);
      d = Math.max(d, Math.abs(r.dot(derecha)) / th - z, Math.abs(r.dot(arriba)) / tv - z);
    }
    return { c, d: d * 1.03 };
  }

  let conLlave = true, u = 0, meta = 0, giro = 0, impulso = 0, visible = true, ultimo = 0, cuadro = 0, ancho = 0, alto = 0;

  function mide() {
    ancho = caja.clientWidth; alto = caja.clientHeight;
    if (!ancho || !alto) return;
    render.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    render.setSize(ancho, alto, false);
    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();
    llave.visible = ancho >= 520;
    conLlave = llave.visible;
    const antes = grupo.rotation.z;
    marcos = [encuadre(0, camara.aspect, conLlave), encuadre(1, camara.aspect, conLlave)];
    grupo.rotation.z = antes;
    pide();
  }

  function pinta(ahora) {
    cuadro = 0;
    if (!marcos) return;
    const dt = Math.min(0.1, ultimo ? (ahora - ultimo) / 1000 : 1 / 60);
    ultimo = ahora;
    if (u !== meta) {
      const paso = dt / (meta > u ? 1.7 : 1.1);
      u = meta > u ? Math.min(meta, u + paso) : Math.max(meta, u - paso);
    }
    if (Math.abs(impulso) > 0.0004) { giro += impulso; impulso *= Math.pow(0.0025, dt); } else impulso = 0;
    postura(u);
    ACERO_LLAVE.opacity = 1 - ss(u, 0.15, 0.55); // al desmontarlo, la llave se desvanece
    llave.visible = conLlave && ACERO_LLAVE.opacity > 0.01;
    const vaiven = quieto ? 0 : Math.sin(ahora / 2600) * 0.09;
    grupo.rotation.z = -0.3 + 0.12 * ss(u, 0, 0.8) + giro + vaiven;
    const k = ss(u, 0.05, 0.75), [a, b] = marcos;
    const c = a.c.clone().lerp(b.c, k), d = a.d + (b.d - a.d) * k;
    camara.position.copy(c).addScaledVector(frente, -d);
    camara.lookAt(c);
    render.render(escena, camara);
    if (visible && !document.hidden && (!quieto || u !== meta || impulso)) pide();
    else ultimo = 0;
  }
  function pide() { if (!cuadro) cuadro = requestAnimationFrame(pinta); }

  function pon(abierto, ya = false) {
    meta = abierto ? 1 : 0;
    if (quieto || ya) u = meta;
    alCambiar(abierto);
    pide();
  }

  // Arrastrar gira; un toque monta o desmonta. El desplazamiento vertical sigue libre.
  let x0 = 0, y0 = 0, xa = 0, pulsado = false, movido = false;
  lienzo.style.touchAction = 'pan-y';
  lienzo.addEventListener('pointerdown', (e) => { if (e.button) return; pulsado = true; movido = false; x0 = xa = e.clientX; y0 = e.clientY; impulso = 0; lienzo.setPointerCapture(e.pointerId); });
  lienzo.addEventListener('pointermove', (e) => {
    if (!pulsado) return;
    if (Math.hypot(e.clientX - x0, e.clientY - y0) > 6) movido = true;
    const d = (e.clientX - xa) * 0.008; xa = e.clientX; giro += d; impulso = quieto ? 0 : d; pide();
  });
  lienzo.addEventListener('pointerup', () => { if (pulsado && !movido) { impulso = 0; pon(meta !== 1); } pulsado = false; });
  lienzo.addEventListener('pointercancel', () => { pulsado = false; });

  new ResizeObserver(mide).observe(caja);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) pide(); }).observe(caja);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) pide(); });
  mide();
  render.compile(escena, camara);

  return { pon, get abierto() { return meta === 1; }, lienzo };
}
