// El mundo de «Prohibido mirar al cielo»: el barrio (con sus ventanas mirando al suelo y su gente cabizbaja), el cielo
// agrietado con los ojos, las cápsulas, la sala de la máquina y la estación sobre un planeta que no es la Tierra.
import * as k from "kit3d";
const { THREE } = k;

export const ROPA = {
  prota: { ...k.ROPAS.protagonista },
};

// Colores de las fachadas que pidió el creador: crema, azul pastel, verde y terracota.
const FACHADAS = ["#f2e6c9", "#cfe0f2", "#c9e3c0", "#d98a62", "#f4ead2", "#bcd6ee", "#b5d7a8", "#cf7b55"];
const TECHOS = ["#b5452d", "#3c4a6b", "#8a3b2a", "#5a4a42", "#a0522d"];

// Listones inclinados delante de cada ventana: todas «apuntan hacia el suelo».
function persianas(g, W, D, pisos) {
  const cols = Math.max(2, Math.floor(W / 3)), cPuerta = Math.floor(cols / 2), m = k.mat("#4a5a6e", { rugoso: 0.6 });
  for (let p = 0; p < pisos; p++) for (let c = 0; c < cols; c++) {
    if (p === 0 && c === cPuerta) continue;
    const x = -W / 2 + (c + 0.5) * (W / cols), y = p * 3.4 + 2.0;
    for (const dy of [0.5, 0, -0.5]) { const l = k.bloque(1.7, 0.55, 0.06, m, x, y + dy, D / 2 + 0.45); l.rotation.x = 0.95; g.add(l); }
  }
}

// Una casa del barrio, mirando a la calle.
export function casa(E, { pos, rumbo, semilla, noche }) {
  const r = k.azar(semilla), W = 8 + Math.round(r() * 2), pisos = 1 + (r() < 0.5 ? 1 : 0);
  const g = k.casa({ pos, rumbo, pisos, noche, ancho: W, fondo: 7, color: k.elige(r, FACHADAS), techo: k.elige(r, TECHOS), chimenea: true, semilla });
  persianas(g, W, 7, pisos);
  E.pon(g);
  return g;
}

// El barrio: dos calles en cruz con su paso de cebra, aceras, casas con jardín y valla, árboles, bancas, faroles,
// montañas y nubes. Devuelve { casas, cosas, gente, puntosAcera }.
export function barrio(E, { noche = false, gente = 26, semilla = 5, largo = 90 } = {}) {
  const r = k.azar(semilla), casas = [], cosas = [];
  E.pon(k.suelo({ mapa: k.texCesped([80, 80]), tam: 1600 }));
  E.pon(k.calle({ largo: 2 * largo + 40, ancho: 9, pos: [0, 0, 0], rumbo: 0 }));
  const cruce = k.calle({ largo: 2 * largo + 40, ancho: 9, pos: [0, 0.01, 0], rumbo: Math.PI / 2, lineas: false }); E.pon(cruce);
  for (const [x, z, ru] of [[0, 8.5, 0], [0, -8.5, 0], [8.5, 0, Math.PI / 2], [-8.5, 0, Math.PI / 2]]) E.pon(k.cebra({ pos: [x, 0, z], rumbo: ru, ancho: 9 }));
  const lado = (eje, s, d) => (eje === "z" ? { pos: [s * 15.5, 0, d], rumbo: -s * Math.PI / 2, valla: [s * 8.6, d], vr: Math.PI / 2 } : { pos: [d, 0, s * 15.5], rumbo: s > 0 ? Math.PI : 0, valla: [d, s * 8.6], vr: 0 });
  let n = 0;
  for (const eje of ["z", "x"]) for (const s of [-1, 1]) for (let d = -largo; d <= largo; d += 14) {
    if (Math.abs(d) < 14) continue;
    const L = lado(eje, s, d + (eje === "x" ? 7 : 0));
    const c = casa(E, { pos: L.pos, rumbo: L.rumbo, semilla: semilla * 100 + n++, noche }); casas.push(c);
    // jardín: valla baja, arbustos y flores
    const v = k.valla({ largo: 9, pos: [L.valla[0], 0, L.valla[1]], rumbo: L.vr, color: k.elige(r, ["#f4f4f2", "#e9e2d0", "#ffffff"]) }); E.pon(v); cosas.push(v);
    const jx = (L.pos[0] + L.valla[0]) / 2, jz = (L.pos[2] + L.valla[1]) / 2;
    const ab = k.arbusto({ pos: [jx + (eje === "x" ? 3 : 0), 0, jz + (eje === "z" ? 3 : 0)] }); E.pon(ab); cosas.push(ab);
    const fl = k.flores({ pos: [jx - (eje === "x" ? 2.5 : 0), 0, jz - (eje === "z" ? 2.5 : 0)], radio: 1.3, n: 8, semilla: n }); E.pon(fl); cosas.push(fl);
  }
  // en las aceras: árboles, faroles y bancas alternados
  for (const eje of ["z", "x"]) for (const s of [-1, 1]) for (let d = -largo + 7; d <= largo; d += 14) {
    if (Math.abs(d) < 12) continue;
    const p = (off) => (eje === "z" ? [s * 6.4, 0, d + off] : [d + off, 0, s * 6.4]);
    const a = k.arbol({ pos: p(0), alto: 7.5, tipo: (n++ % 3 === 0) ? "cerezo" : "redondo", semilla: n }); E.pon(a); cosas.push(a);
    const f = k.farol({ pos: p(4), luz: noche, alto: 6.2 }); E.pon(f); cosas.push(f);
    if ((d / 14 | 0) % 2 === 0) { const b = k.banca({ pos: p(-4), rumbo: eje === "z" ? -s * Math.PI / 2 : (s > 0 ? Math.PI : 0) }); E.pon(b); cosas.push(b); }
  }
  // montañas lejanas y nubes
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + 0.3; E.pon(k.montana({ pos: [Math.sin(a) * 520, 0, Math.cos(a) * 520], alto: 120 + r() * 90, ancho: 220 + r() * 80, color: k.elige(r, ["#6f9a5a", "#7aa06a", "#5f8a5a"]), nieve: r() < 0.4, semilla: i + 3 })); }
  if (!noche) for (let i = 0; i < 12; i++) E.pon(k.nube({ pos: [(r() - 0.5) * 500, 70 + r() * 40, (r() - 0.5) * 500], tam: 7 + r() * 5, semilla: i }));
  // la gente, por las aceras y cabizbaja
  const puntos = [];
  for (let i = 0; i < gente; i++) {
    const eje = i % 2 ? "z" : "x", s = r() < 0.5 ? -1 : 1, d = (r() - 0.5) * 2 * (largo - 10);
    if (Math.abs(d) < 10) continue;
    puntos.push(eje === "z" ? [s * 5.6, d] : [d, s * 5.6]);
  }
  const G = k.multitud(E, { puntos, animo: "pasea", caras: ["normal", "triste", "normal"] });
  G.gente.forEach((g, i) => {
    const enZ = Math.abs(g.pos[0]) < 7 && Math.abs(g.pos[0]) > 4; g.rumbo = enZ ? (i % 2 ? 0 : Math.PI) : (i % 2 ? Math.PI / 2 : -Math.PI / 2);
    g.pose = (t, q) => ({ ...k.poseAnda(t * 7 + q.fase, 0.7), cab: [0, 0.6, 0] }); // caminan mirando al suelo
  });
  return { casas, cosas, gente: G };
}

// ── el cielo agrietado y los ojos ─────────────────────────────────────────────────────────────────
// Grietas que brillan en un techo a «alto», ramificadas desde el centro; dos ojos gigantes en la grieta mayor.
// Devuelve { grietas (0-1: cuánto se han abierto), ojos(u: abiertos 0-1, mira: [x, z]), brillo }.
export function cieloRoto(E, { centro = [0, 0], alto = 260, color = "#bfe8ff", semilla = 7 } = {}) {
  const r = k.azar(semilla), g = new THREE.Group(); g.position.set(centro[0], alto, centro[1]);
  const mG = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const segs = [];
  const rama = (x, z, ang, largo, grosor, nivel, t0) => {
    let px = x, pz = z;
    const pasos = 5 + Math.floor(r() * 4);
    for (let i = 0; i < pasos; i++) {
      ang += (r() - 0.5) * 0.9; const l = largo / pasos;
      const nx = px + Math.sin(ang) * l, nz = pz + Math.cos(ang) * l;
      const s = new THREE.Mesh(new THREE.BoxGeometry(grosor, 0.5, Math.hypot(nx - px, nz - pz) + grosor * 0.6), mG);
      s.position.set((px + nx) / 2, 0, (pz + nz) / 2); s.rotation.y = Math.atan2(nx - px, nz - pz); s.userData.t = t0 + (i / pasos) * 0.5; g.add(s); segs.push(s);
      if (nivel < 2 && r() < 0.45) rama(nx, nz, ang + (r() < 0.5 ? -1 : 1) * (0.6 + r() * 0.6), largo * 0.5, grosor * 0.6, nivel + 1, s.userData.t);
      px = nx; pz = nz;
    }
  };
  for (let i = 0; i < 9; i++) rama(0, 0, (i / 9) * Math.PI * 2 + r() * 0.3, 240 + r() * 160, 3.2, 0, 0);
  // la abertura oscura donde están los ojos
  const hueco = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), new THREE.MeshBasicMaterial({ color: "#05030a", fog: false }));
  hueco.scale.set(150, 8, 62); hueco.position.y = 6; g.add(hueco);
  const borde = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 8, 64), mG); borde.rotation.x = Math.PI / 2; borde.scale.set(150, 62, 62); borde.position.y = 1; g.add(borde);
  // los ojos (miran hacia abajo, a la ciudad)
  const ojos = [-1, 1].map((s) => {
    const o = new THREE.Group(); o.position.set(s * 62, 0, 0); g.add(o);
    const blanco = new THREE.Mesh(new THREE.SphereGeometry(28, 32, 20), new THREE.MeshStandardMaterial({ color: "#f4ede0", emissive: new THREE.Color("#fff4dc"), emissiveIntensity: 0.08, roughness: 0.4, fog: false }));
    blanco.scale.y = 0.7; o.add(blanco);
    const iris = new THREE.Mesh(new THREE.CircleGeometry(13, 40), new THREE.MeshBasicMaterial({ color: "#ffb21a", fog: false })); iris.rotation.x = Math.PI / 2; iris.position.y = -19.8; o.add(iris);
    const pupila = new THREE.Mesh(new THREE.CircleGeometry(6, 32), new THREE.MeshBasicMaterial({ color: "#0a0505", fog: false })); pupila.rotation.x = Math.PI / 2; pupila.position.y = -20; o.add(pupila);
    const brillo = new THREE.Mesh(new THREE.CircleGeometry(2.4, 16), new THREE.MeshBasicMaterial({ color: "#ffffff", fog: false })); brillo.rotation.x = Math.PI / 2; brillo.position.set(4, -20.1, -4); o.add(brillo);
    const parpado = new THREE.Mesh(new THREE.SphereGeometry(29.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#2a1a30", roughness: 0.8, fog: false, side: THREE.DoubleSide }));
    parpado.scale.y = 0.75; o.add(parpado);
    return { o, iris, pupila, brillo, parpado };
  });
  const luz = new THREE.PointLight("#ffd28a", 0, 900, 1.2); luz.position.set(0, -30, 0); g.add(luz);
  E.pon(g);
  return {
    objeto: g,
    poner({ t = 0, grietas = 1, abiertos = 1, mira = [0, 0], rojo = 0 } = {}) {
      mG.color.lerpColors(new THREE.Color(color), new THREE.Color("#ff3a2a"), rojo); luz.color.lerpColors(new THREE.Color("#ffd28a"), new THREE.Color("#ff2a1a"), rojo);
      for (const s of segs) { const u = k.clamp((grietas * 1.6 - s.userData.t) / 0.4, 0, 1); s.visible = u > 0; s.scale.z = Math.max(0.01, u); }
      mG.opacity = 0.9 * Math.min(1, grietas * 2) * (0.85 + 0.15 * Math.sin(t * 3));
      hueco.scale.set(150 * Math.min(1, abiertos * 1.3 + 0.001), 8, 62 * Math.min(1, abiertos * 1.3 + 0.001)); hueco.visible = abiertos > 0.01; borde.visible = hueco.visible;
      for (const e of ojos) {
        e.o.visible = abiertos > 0.01; e.iris.material.color.lerpColors(new THREE.Color("#ffb21a"), new THREE.Color("#ff1a1a"), rojo);
        e.parpado.rotation.x = Math.PI * (1 - abiertos) * 0.5 + 0.0001; // cerrado: el párpado tapa la cara de abajo
        e.parpado.scale.y = 0.75 * (1 - abiertos) + 0.01;
        const [mx, mz] = mira; for (const p of [e.iris, e.pupila]) { p.position.x = k.clamp(mx, -1, 1) * 9; p.position.z = k.clamp(mz, -1, 1) * 6; }
        e.brillo.position.x = 4 + k.clamp(mx, -1, 1) * 9; e.brillo.position.z = -4 + k.clamp(mz, -1, 1) * 6;
      }
      luz.intensity = 0;
    },
  };
}

// ── las cápsulas ──────────────────────────────────────────────────────────────────────────────────
const vidrio = () => new THREE.MeshStandardMaterial({ color: "#9fe6ff", transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.2, emissive: new THREE.Color("#4fd0ff"), emissiveIntensity: 0.25, depthWrite: false });
const liquido = () => new THREE.MeshStandardMaterial({ color: "#3fd6c8", transparent: true, opacity: 0.32, emissive: new THREE.Color("#1fc8d8"), emissiveIntensity: 0.6, depthWrite: false });
// Una cápsula de pie (2,4 de radio, 8 de alto) con su base, su tapa, sus luces y sus cables al techo.
export function capsula(E, { pos = [0, 0, 0], cables = 40 } = {}) {
  const g = new THREE.Group(), metal = k.mat("#4a525e", { metal: 0.7, rugoso: 0.35 }), luzm = k.mat("#5fe0ff", { emite: 2.2 });
  g.add(k.cilindro(2.8, 3.0, 1.0, metal, 0, 0.5, 0, 24));
  g.add(k.cilindro(2.8, 2.6, 1.0, metal, 0, 9.0, 0, 24));
  for (const y of [0.95, 8.55]) g.add(k.cilindro(2.5, 2.5, 0.12, luzm, 0, y, 0, 24));
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 7.4, 24), liquido()); liq.position.y = 4.75; g.add(liq);
  const vid = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 7.6, 24, 1, true), vidrio()); vid.position.y = 4.75; g.add(vid);
  for (const a of [0.6, 2.4, 4.2]) { const c = k.cilindro(0.22, 0.22, cables, k.mat("#1c2028", { rugoso: 0.6 }), Math.sin(a) * 1.6, 9.5 + cables / 2, Math.cos(a) * 1.6, 6); g.add(c); }
  g.position.set(...pos); E.pon(g);
  return g;
}

// La sala de la máquina: miles de cápsulas en filas y pisos alrededor de un núcleo que late.
// Las cápsulas lejanas son instancias (baratas); a las cercanas se les pone gente de verdad desde la escena.
export function salaMaquina(E, { filas = 26, columnas = 22, pisos = 6, sep = 9, altoPiso = 13 } = {}) {
  const suelo = k.tex("rejilla-sala", 512, 512, (g, w, h) => { g.fillStyle = "#14181f"; g.fillRect(0, 0, w, h); g.strokeStyle = "#2fd0ff"; g.globalAlpha = 0.5; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / 8); g.lineTo(w, i * h / 8); g.stroke(); } }, { repetir: [60, 60] });
  E.pon(k.suelo({ material: k.mat("#ffffff", { mapa: suelo, rugoso: 0.5, metal: 0.4 }), tam: 900 }));
  // posiciones: un gran rectángulo de pisos (galerías) a ambos lados de un pasillo central
  const P = [];
  for (let p = 0; p < pisos; p++) for (let f = 0; f < filas; f++) for (let c = 0; c < columnas; c++) {
    const x = (c - (columnas - 1) / 2) * sep; if (Math.abs(x) < 14) continue;
    P.push([x, p * altoPiso, -f * sep - 10]);
  }
  const n = P.length, m4 = new THREE.Matrix4();
  const inst = (geo, mat, dy) => { const im = new THREE.InstancedMesh(geo, mat, n); P.forEach((q, i) => { m4.makeTranslation(q[0], q[1] + dy, q[2]); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; E.pon(im); return im; };
  inst(new THREE.CylinderGeometry(2.8, 3.0, 1.0, 16), k.mat("#4a525e", { metal: 0.7, rugoso: 0.35 }), 0.5);
  inst(new THREE.CylinderGeometry(2.8, 2.6, 1.0, 16), k.mat("#4a525e", { metal: 0.7, rugoso: 0.35 }), 9.0);
  inst(new THREE.CylinderGeometry(2.3, 2.3, 7.4, 16), liquido(), 4.75);
  inst(new THREE.CylinderGeometry(2.55, 2.55, 0.14, 16), k.mat("#5fe0ff", { emite: 2.2 }), 0.95);
  // una silueta dentro de cada una (el cuerpo de alguien dormido)
  inst(new THREE.BoxGeometry(1.6, 4.6, 0.9), k.mat("#2a4a56", { rugoso: 0.8 }), 3.6);
  inst(new THREE.BoxGeometry(1.1, 1.1, 1.1), k.mat("#c99a6a", { rugoso: 0.8 }), 6.6);
  inst(new THREE.CylinderGeometry(0.2, 0.2, altoPiso - 9.5, 5), k.mat("#1c2028"), 9.5 + (altoPiso - 9.5) / 2);
  // las galerías de cada piso
  for (let p = 1; p < pisos; p++) for (const s of [-1, 1]) E.pon(k.bloque(columnas * sep / 2 - 10, 0.6, filas * sep, k.mat("#2a3038", { metal: 0.5, rugoso: 0.4 }), s * (columnas * sep / 4 + 5), p * altoPiso - 0.3, -filas * sep / 2 - 6));
  // el núcleo de la máquina, al fondo del pasillo
  const zN = -filas * sep - 40, nucleo = new THREE.Group(); nucleo.position.set(0, 0, zN);
  nucleo.add(k.cilindro(16, 20, pisos * altoPiso + 40, k.mat("#2a3040", { metal: 0.8, rugoso: 0.3 }), 0, (pisos * altoPiso + 40) / 2, 0, 32));
  const anillos = []; for (let i = 0; i < 8; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry(21, 0.9, 8, 48), k.mat("#5fe0ff", { emite: 2.5 })); a.rotation.x = Math.PI / 2; a.position.y = 8 + i * 11; nucleo.add(a); anillos.push(a); }
  E.pon(nucleo);
  // techo con luces
  E.pon(k.bloque(columnas * sep + 40, 2, filas * sep + 120, k.mat("#1a1e26"), 0, pisos * altoPiso + 12, -filas * sep / 2 - 20));
  E.anima((t) => anillos.forEach((a, i) => { a.material.emissiveIntensity = 1.5 + 1.2 * Math.max(0, Math.sin(t * 3 - i * 0.6)); }));
  return { posiciones: P, nucleo, zNucleo: zN };
}

// ── el espacio ──────────────────────────────────────────────────────────────────────────────────
// Un planeta que no es la Tierra: morado y naranja, con anillos. Devuelve el grupo.
export function planeta(E, { pos = [0, 0, -900], radio = 380 } = {}) {
  const t = k.tex("planeta-ajeno", 1024, 512, (g, w, h) => {
    const r = k.azar(9);
    for (let y = 0; y < h; y += 2) { const v = Math.sin(y * 0.035) * 0.5 + Math.sin(y * 0.11 + 2) * 0.3 + (r() - 0.5) * 0.25; g.fillStyle = v > 0.3 ? "#e8894a" : v > -0.1 ? "#8a3fb8" : v > -0.45 ? "#5a2a8a" : "#f2c27a"; g.fillRect(0, y, w, 2); }
    g.globalAlpha = 0.35; for (let i = 0; i < 40; i++) { g.fillStyle = r() < 0.5 ? "#ffd0a0" : "#3a1a5a"; g.beginPath(); g.ellipse(r() * w, r() * h, 20 + r() * 70, 5 + r() * 12, 0, 0, Math.PI * 2); g.fill(); }
  });
  const g = new THREE.Group(); g.position.set(...pos);
  const esf = new THREE.Mesh(new THREE.SphereGeometry(radio, 64, 32), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, emissive: new THREE.Color("#2a0a3a"), emissiveIntensity: 0.25, fog: false }));
  esf.rotation.z = 0.35; g.add(esf);
  const ta = k.tex("anillos-ajenos", 512, 8, (c, w, h) => { const r = k.azar(3); for (let x = 0; x < w; x++) { c.fillStyle = `rgba(${200 + r() * 55 | 0},${150 + r() * 60 | 0},${120 + r() * 60 | 0},${(0.15 + r() * 0.6) * (Math.sin(x * 0.07) * 0.5 + 0.5)})`; c.fillRect(x, 0, 1, h); } });
  const geo = new THREE.RingGeometry(radio * 1.3, radio * 2.1, 128, 1), p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) { const d = Math.hypot(p.getX(i), p.getY(i)); uv.setXY(i, (d - radio * 1.3) / (radio * 0.8), 0.5); }
  const an = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: ta, transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false }));
  an.rotation.x = Math.PI / 2 - 0.28; an.rotation.y = 0.35; g.add(an);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(radio * 1.04, 48, 24), new THREE.MeshBasicMaterial({ color: "#c08aff", transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, side: THREE.BackSide, depthWrite: false, fog: false }));
  g.add(halo);
  E.pon(g); g.esfera = esf; return g;
}

// La estación: un anillo enorme con un eje central, llena de ventanitas encendidas. Centro en «pos».
export function estacion(E, { pos = [0, 0, 0], radio = 120 } = {}) {
  const g = new THREE.Group(); g.position.set(...pos);
  const casco = k.mat("#8a93a3", { metal: 0.7, rugoso: 0.35 });
  const vent = k.tex("ventanitas", 512, 64, (c, w, h) => { c.fillStyle = "#3a4250"; c.fillRect(0, 0, w, h); const r = k.azar(4); for (let x = 4; x < w; x += 10) for (let y = 10; y < h - 8; y += 16) if (r() < 0.8) { c.fillStyle = r() < 0.8 ? "#ffe0a0" : "#8fe6ff"; c.fillRect(x, y, 5, 7); } }, { repetir: [24, 1] });
  const mAnillo = new THREE.MeshStandardMaterial({ map: vent, emissiveMap: vent, emissive: new THREE.Color("#ffffff"), emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.4 });
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(radio, 14, 24, 120), mAnillo); g.add(anillo);
  g.add(k.cilindro(18, 18, 90, casco, 0, 0, 0, 24)).rotation.x = Math.PI / 2;
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2, b = k.bloque(5, radio - 18, 5, casco, Math.sin(a) * (radio / 2 + 9), Math.cos(a) * (radio / 2 + 9), 0); b.rotation.z = -a; g.add(b); }
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, l = k.bloque(2, 2, 2, k.mat(i % 2 ? "#ff4a3a" : "#5fe0ff", { emite: 3 }), Math.sin(a) * (radio + 15), Math.cos(a) * (radio + 15), 0); g.add(l); }
  E.pon(g); return g;
}

// Quita del barrio lo que tape la cámara: árboles, faroles, bancas, vallas y gente donde fuera(x, z) diga true.
export function despejar(B, fuera) {
  for (const c of B.cosas) if (fuera(c.position.x, c.position.z)) c.visible = false;
  if (B.gente) for (const g of B.gente.gente) if (fuera(g.pos[0], g.pos[2])) { g.p.poner({ visible: false }); g.oculto = true; }
}
