// El mundo de «El botón rojo de la muñeca»: un pueblo alegre y claro donde todos llevan un botón rojo en la muñeca
// izquierda, el supermercado, el hombre de negro y el cielo que se abre.
import * as k from "kit3d";
const { THREE } = k;

export const ROPA = {
  prota: { ...k.ROPAS.protagonista },
  negro: { piel: "#e8b88a", camisa: "#15161b", mangas: "#15161b", pantalon: "#15161b", zapatos: "#0b0b0b", pelo: { estilo: "rapado", color: "#111" }, detalle: "traje", corbata: "#0b0b0b" },
  cajera: { ...k.ROPAS.comun2 },
};

// El botón rojo en la muñeca izquierda (mira hacia delante del brazo; con el brazo al frente, mira hacia arriba).
export function boton(P, { grande = 1 } = {}) {
  const brazo = P.mano(-1);
  const g = new THREE.Group(); g.position.set(0, -1.35, 0.5); brazo.add(g);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34 * grande, 0.38 * grande, 0.1, 24), k.mat("#2a2d33", { metal: 0.6, rugoso: 0.4 }));
  base.rotation.x = Math.PI / 2; g.add(base);
  const mB = k.mat("#ff2a2a", { emite: 0.6, colorEmite: "#ff2a2a", rugoso: 0.3 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * grande, 0.27 * grande, 0.16, 24), mB);
  b.rotation.x = Math.PI / 2; b.position.z = 0.1; g.add(b);
  return {
    grupo: g,
    poner({ brillo = 0.6, hundido = 0, fuera = 0 } = {}) {
      b.position.z = 0.1 - 0.08 * hundido; mB.emissiveIntensity = brillo;
      const s = Math.max(0.001, 1 - fuera); g.scale.set(s, s, s); g.visible = fuera < 1;
    },
  };
}

// Lentes oscuros para el hombre de negro.
export function lentesNegros(P) {
  const m = k.mat("#050507", { metal: 0.9, rugoso: 0.15 });
  const g = new THREE.Group();
  g.add(k.bloque(1.32, 0.3, 0.06, m, 0, 0.84, 0.66));
  P.cab.add(g); return g;
}

// El pueblo de día, claro y alegre, con su gente (cada uno con su botón).
// libre: radio alrededor del centro (donde pasa la acción) sin nadie que tape la cámara.
export function pueblo(E, { gente = 22, semilla = 4, fuente = false, libre = 10 } = {}) {
  const P = k.pueblo(E, { semilla, gente, fuente, animo: "pasea" });
  const botones = (P.gente?.gente || []).map((g) => boton(g.p));
  const mover = P.gente.mover;
  P.gente.mover = (t) => { mover(t); for (const g of P.gente.gente) { const o = g.p.objeto.position; g.p.objeto.visible = Math.hypot(o.x, o.z) > libre; } };
  for (let i = 0; i < 10; i++) E.pon(k.nube({ pos: [Math.sin(i * 1.7) * 220, 70 + (i % 3) * 14, Math.cos(i * 1.7) * 220 - 60], tam: 8 + (i % 4) * 2, semilla: i }));
  return { ...P, botones };
}

// Un pájaro de bloques (se puede dejar quieto en el aire).
export function pajaro(E, pos, color = "#f4f4f4") {
  const g = new THREE.Group(), m = k.mat(color, { plano: true });
  g.add(k.bloque(0.9, 0.5, 0.5, m, 0, 0, 0));
  const alas = [-1, 1].map((s) => { const a = k.bloque(1.0, 0.1, 0.5, m, s * 0.7, 0.1, 0); g.add(a); return a; });
  g.add(k.bloque(0.25, 0.2, 0.3, k.mat("#f2a81d"), 0, 0, 0.4));
  g.position.set(...pos); E.pon(g);
  return { g, aletea(f) { alas.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * Math.sin(f) * 0.7; }); } };
}

// El supermercado: piso de baldosa, paredes claras, góndolas llenas de productos de colores y el congelador.
export function supermercado(E) {
  E.pon(k.cuarto({ ancho: 34, fondo: 40, alto: 11, pared: "#eaf4fb", piso: "baldosa", techo: true }));
  const cols = ["#e8473b", "#f2c94c", "#4caf50", "#3f7fd6", "#f28db2", "#e8853d", "#8e5bd6", "#ffffff"], r = k.azar(5);
  for (const x of [-11, -4, 4, 11]) for (let z = -14; z <= 6; z += 10) {
    const g = new THREE.Group(); g.position.set(x, 0, z);
    g.add(k.bloque(3, 5.4, 8, k.mat("#f4f4f2"), 0, 2.7, 0));
    for (let n = 0; n < 4; n++) for (let j = 0; j < 7; j++) for (const s of [-1, 1]) {
      const h = 0.6 + r() * 0.5, c = cols[(n * 7 + j + (s > 0 ? 3 : 0)) % cols.length];
      g.add(k.bloque(0.5, h, 0.9, k.mat(c, { plano: true }), s * 1.75, 0.9 + n * 1.25 + h / 2, -3.3 + j * 1.1));
    }
    E.pon(g);
  }
  const cong = new THREE.Group(); cong.position.set(0, 0, 13);
  cong.add(k.bloque(8, 2.4, 3, k.mat("#f4f6f8", { metal: 0.3, rugoso: 0.4 }), 0, 1.2, 0));
  cong.add(k.bloque(7.6, 0.1, 2.6, new THREE.MeshStandardMaterial({ color: "#bfe8ff", transparent: true, opacity: 0.45, roughness: 0.05 }), 0, 2.45, 0));
  for (let i = 0; i < 12; i++) cong.add(k.bloque(0.8, 0.5, 0.8, k.mat(cols[i % cols.length], { plano: true }), -3.2 + (i % 6) * 1.3, 2.1, i < 6 ? -0.6 : 0.6));
  E.pon(cong);
  E.pon(k.letrero({ texto: "SÚPER", fondo: "#e8473b", ancho: 10, alto: 2, pos: [0, 9.2, -19.6] }));
  for (let i = 0; i < 6; i++) E.pon(k.bloque(6, 0.15, 1, k.mat("#ffffff", { emite: 1.2, colorEmite: "#ffffff" }), (i % 2 ? 6 : -6), 10.8, -12 + Math.floor(i / 2) * 12));
}

// Un helado de cono (para sostener en la mano).
export function helado() {
  const g = new THREE.Group();
  const cono = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.0, 12), k.mat("#d9a05a", { rugoso: 0.8 })); cono.rotation.x = Math.PI; g.add(cono);
  for (const [c, y] of [["#f28db2", 0.65], ["#fff2d6", 1.05]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 12), k.mat(c, { rugoso: 0.6 })); b.position.y = y; g.add(b); }
  return g;
}

// El cielo que se abre: una rendija de luz que se ensancha en el cielo azul. Devuelve poner(u 0-1).
export function cieloAbierto(E, { centro = [0, 140, -160], ancho = 220, mira = [0, 4, 30] } = {}) {
  const g = new THREE.Group(); g.position.set(...centro); g.lookAt(...mira);
  const luz = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.95, fog: false }));
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: "#bff2ff", transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  const bordes = [-1, 1].map(() => new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), k.mat("#5aa8f0", { plano: true })));
  g.add(halo); g.add(luz); bordes.forEach((b) => g.add(b));
  E.pon(g);
  return (u) => {
    const h = Math.max(0.001, 70 * u);
    luz.scale.set(ancho, h, 1); halo.scale.set(ancho * 1.15, h * 1.6 + 6, 1); halo.position.z = -0.5;
    luz.visible = halo.visible = u > 0.005;
    bordes.forEach((b, i) => { b.scale.set(ancho * 1.1, 6, 6); b.position.set(0, (i ? 1 : -1) * (h / 2 + 3), 1); b.visible = u > 0.005; });
  };
}

// La escena de día, clara: cielo azul, luz cálida, colores vivos.
export function escenaDia(o = {}) {
  return k.escena({ cielo: "dia", niebla: [220, 1300], ...o, post: { bloom: 0.3, vineta: 0.22, saturacion: 1.15, calidez: 0.5, ...(o.post || {}) } });
}

// Pone al prota con el brazo izquierdo al frente (el botón mirando arriba) y la mano derecha acercándose a él:
// acerca 0 = lejos, 1 = encima del botón. Devuelve dónde está la muñeca.
const BI = [1.35, -1.0], CAB = [0.15, 0.55, 0];
function poseBrazo(bd) { return { ...k.POSE_QUIETA, bi: BI, bd, cab: CAB }; }
export function brazoAlFrente(P, { pos = [0, 0, 0], rumbo = 0, acerca = 0, tiembla = 0, t = 0, cara = "normal" } = {}) {
  // Una vez por personaje: busca el ángulo del brazo derecho que deja la mano justo encima del botón.
  if (!P._bdBoton) {
    P.poner({ pos: [0, 0, 0], rumbo: 0, pose: poseBrazo([0, 0]) });
    const b = P.donde("mano-i"), meta = [b[0], b[1] + 0.5, b[2] + 0.1];
    let mejor = [1, 0], d0 = 1e9;
    for (let a = 0.6; a <= 2.2; a += 0.04) for (let c = -1.2; c <= 0.4; c += 0.04) {
      P.poner({ pos: [0, 0, 0], rumbo: 0, pose: poseBrazo([a, c]) });
      const h = P.donde("mano-d"), d = Math.hypot(h[0] - meta[0], h[1] - meta[1], h[2] - meta[2]);
      if (d < d0) { d0 = d; mejor = [a, c]; }
    }
    P._bdBoton = mejor;
  }
  const [a1, c1] = P._bdBoton, a0 = 0.35, c0 = 0.2;
  const tr = tiembla * Math.sin(t * 38) * 0.035;
  P.poner({ pos, rumbo, cara, pose: poseBrazo([a0 + (a1 - a0) * acerca + tr, c0 + (c1 - c0) * acerca + tr * 0.5]) });
  return P.donde("mano-i");
}

// Pone a alguien con la mano derecha en un punto (por ejemplo el hombro de otro): mueve el cuerpo para que llegue.
export function manoEn(P, punto, { rumbo = 0, pose = {}, cara = "normal", boca = 0 } = {}) {
  const pz = { ...k.POSE_QUIETA, bd: [1.5, -0.15], ...pose };
  P.poner({ pos: [0, 0, 0], rumbo, pose: pz, cara, boca });
  const m = P.donde("mano-d");
  P.poner({ pos: [punto[0] - m[0], 0, punto[2] - m[2]], rumbo, pose: pz, cara, boca });
}

// ───────────── Parte 2 ─────────────
ROPA.abuela = { ...k.ROPAS.abuela };
ROPA.madre = { ...k.ROPAS.madre, camisa: "#f28db2", mangas: "#f28db2" };

// Una turba de gente con los ojos rojos. correr(t, centro[x,z], rumbo, quietos) los pone en grupo.
export function turba(E, { n = 18, semilla = 3, filas = 4 } = {}) {
  const r = k.azar(semilla), gente = [];
  for (let i = 0; i < n; i++) {
    const p = k.personaje(E, k.ropaAlAzar ? k.ropaAlAzar(r) : k.ROPAS[k.ROPAS_GENTE[i % k.ROPAS_GENTE.length]]);
    gente.push({ p, dx: (i % Math.ceil(n / filas) - Math.ceil(n / filas) / 2) * 1.9 + (r() - 0.5) * 0.8, dz: -Math.floor(i / Math.ceil(n / filas)) * 2.6 - r() * 1.2, f: r() * 6, v: 0.9 + r() * 0.25 });
  }
  return {
    gente,
    correr(t, [cx, cz], rumbo = 0, { rojos = true, quietos = false, cara = "decidido" } = {}) {
      const c = Math.cos(rumbo), s = Math.sin(rumbo);
      for (const g of gente) {
        const x = cx + g.dx * c + g.dz * s, z = cz - g.dx * s + g.dz * c;
        g.p.poner({ pos: [x, 0, z], rumbo, pose: quietos ? k.POSE_QUIETA : k.poseCorre(t * 9 * g.v + g.f, 1), cara, ojosRojos: rojos });
      }
    },
  };
}

// Una puerta que flota en medio de la calle, con luz celeste detrás. poner({t, abre}).
export function puertaFlotante(E, pos) {
  const g = new THREE.Group(); g.position.set(...pos); E.pon(g);
  const p = k.puerta({ color: "#f4f4f4" }); g.add(p);
  const luz = k.bloque(2.4, 4.6, 0.05, k.mat("#bff2ff", { emite: 2.2, colorEmite: "#7fe3ff" }), 0, 2.3, -0.05); g.add(luz);
  const marco = k.mat("#5fd0ff", { emite: 1.4, colorEmite: "#5fd0ff" });
  for (const s of [-1, 1]) g.add(k.bloque(0.12, 5.0, 0.5, marco, s * 1.45, 2.4, 0));
  g.add(k.bloque(3.0, 0.12, 0.5, marco, 0, 4.95, 0));
  return { g, poner({ t = 0, abre = 0 } = {}) { g.position.y = pos[1] + 0.25 * Math.sin(t * 2.2); g.rotation.y = 0.06 * Math.sin(t * 1.3); p.abrir(abre); } };
}

// La sala de computadoras: blanca y enorme, filas de servidores con lucecitas y una pantalla gigante al fondo.
export function salaPC(E) {
  E.pon(k.cuarto({ ancho: 44, fondo: 56, alto: 18, pared: "#eef3f8", piso: "baldosa", techo: true, ventana: false }));
  const luces = [], cols = ["#5fd0ff", "#4cff9a", "#5fd0ff", "#ffffff"], r = k.azar(9);
  for (const x of [-15, -9, 9, 15]) for (let z = -18; z <= 14; z += 8) {
    const g = new THREE.Group(); g.position.set(x, 0, z);
    g.add(k.bloque(3, 9, 6, k.mat("#d9e1ea", { metal: 0.4, rugoso: 0.35 }), 0, 4.5, 0));
    for (const s of [-1, 1]) for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) {
      const m = k.mat(cols[(i + j) % cols.length], { emite: 1.6, colorEmite: cols[(i + j) % cols.length] });
      const b = k.bloque(0.08, 0.12, 0.5, m, s * 1.52, 0.8 + i * 0.8, -2.2 + j * 1.4); g.add(b); luces.push({ m, f: r() * 10, v: 2 + r() * 6 });
    }
    E.pon(g);
  }
  const pant = k.mat("#0d2a4a", { emite: 1.0, colorEmite: "#1e88e5" });
  E.pon(k.bloque(26, 11, 0.3, k.mat("#1a1f28"), 0, 9.5, -27.6));
  E.pon(k.bloque(25, 10, 0.1, pant, 0, 9.5, -27.4));
  for (let i = 0; i < 8; i++) E.pon(k.bloque(8, 0.15, 1.2, k.mat("#ffffff", { emite: 1.3, colorEmite: "#ffffff" }), (i % 2 ? 8 : -8), 17.7, -22 + Math.floor(i / 2) * 12));
  k.luz(E, { pos: [0, 14, 0], color: "#eaf6ff", fuerza: 160, alcance: 60 });
  return { pantalla: pant, latir(t) { for (const l of luces) l.m.emissiveIntensity = 0.4 + 1.6 * (Math.sin(t * l.v + l.f) > 0.2 ? 1 : 0.15); } };
}

// El pedestal con el botón grande «SALIR DEL JUEGO». La parte de arriba queda a la altura «alto».
export function pedestal(E, pos, { alto = 3.2 } = {}) {
  const g = new THREE.Group(); g.position.set(...pos); E.pon(g);
  g.add(k.bloque(1.8, alto, 1.8, k.mat("#f4f6f8", { metal: 0.3, rugoso: 0.3 }), 0, alto / 2, 0));
  g.add(k.bloque(2.1, 0.2, 2.1, k.mat("#5fd0ff", { emite: 1.2, colorEmite: "#5fd0ff" }), 0, alto + 0.05, 0));
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.18, 28), k.mat("#2a2d33", { metal: 0.6, rugoso: 0.4 })); base.position.y = alto + 0.24; g.add(base);
  const mB = k.mat("#ff2a2a", { emite: 0.8, colorEmite: "#ff2a2a", rugoso: 0.3 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.5, 0.3, 28), mB); b.position.y = alto + 0.45; g.add(b);
  const cartel = k.letrero({ texto: "SALIR DEL JUEGO", fondo: "#e8473b", ancho: 6, alto: 1.3, pos: [0, alto + 3.2, -0.6] }); g.add(cartel);
  return { g, tope: [pos[0], pos[1] + alto + 0.6, pos[2]], poner({ hundido = 0, brillo = 0.8 } = {}) { b.position.y = alto + 0.45 - 0.16 * hundido; mB.emissiveIntensity = brillo; } };
}

// Gafas de realidad virtual en la cabeza. poner(arriba 0-1): 1 = subidas a la frente.
export function gafasVR(P) {
  const g = new THREE.Group();
  g.add(k.bloque(1.45, 0.55, 0.45, k.mat("#f4f4f4", { rugoso: 0.4 }), 0, 0, 0));
  g.add(k.bloque(1.3, 0.12, 0.05, k.mat("#5fd0ff", { emite: 1.5, colorEmite: "#5fd0ff" }), 0, 0, 0.24));
  g.add(k.bloque(1.5, 0.16, 1.3, k.mat("#2a2d33"), 0, 0.05, -0.6));
  P.cab.add(g);
  return (arriba = 0) => { g.position.set(0, 0.82 + 0.55 * arriba, 0.7 - 0.1 * arriba); g.rotation.x = -0.35 * arriba; };
}

// Su habitación: cama, estante, lámpara, la puerta al fondo y un reloj en la pared. Devuelve { puerta, reloj(min) }.
export function habitacion(E) {
  E.pon(k.cuarto({ ancho: 26, fondo: 20, alto: 17, pared: "#dfeaf7", piso: "madera" }));
  E.pon(k.cama({ pos: [5, 0, -5], cobija: "#3f7fd6" }));
  E.pon(k.estante({ pos: [-11.5, 0, -2], rumbo: Math.PI / 2 }));
  E.pon(k.lampara({ pos: [10.5, 0, -8] }));
  E.pon(k.bloque(5, 0.2, 2.4, k.mat("#ffffff", { mapa: undefined }), -3, 3.2, -8.8));
  const puerta = k.puerta({ pos: [-7, 0, -9.75], color: "#7a4a2a" }); E.pon(puerta);
  const R = new THREE.Group(); R.position.set(0, 7.6, -9.75); E.pon(R);
  const disco = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.2, 40), k.mat("#ffffff")); disco.rotation.x = Math.PI / 2; R.add(disco);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.12, 8, 40), k.mat("#2a2d33")); aro.position.z = 0.1; R.add(aro);
  const hora = new THREE.Group(), min = new THREE.Group(); hora.position.z = min.position.z = 0.16; R.add(hora); R.add(min);
  hora.add(k.bloque(0.12, 0.7, 0.05, k.mat("#2a2d33"), 0, 0.35, 0)); min.add(k.bloque(0.08, 1.05, 0.05, k.mat("#e8473b"), 0, 0.52, 0));
  k.luz(E, { pos: [2, 9, 2], color: "#fff2dc", fuerza: 80, alcance: 30 });
  return { puerta, reloj(m) { min.rotation.z = -m / 60 * Math.PI * 2; hora.rotation.z = -(10 + m / 60) / 12 * Math.PI * 2; } };
}

// ───────────── Parte 3 ─────────────
// El baño con espejo. El espejo es un hueco en la pared: detrás hay un baño gemelo con su reflejo (otro personaje
// que copia sus poses mirando hacia el otro lado). Devuelve { reflejo, letrero(u) } y la z de la pared.
export function banio(E, { reflejo }) {
  const W = 16, D = 14, H = 11, Z = -D / 2, pared = k.mat("#e6f3f6", { rugoso: 0.6 }), azul = k.mat("#9ed0e6", { rugoso: 0.5 });
  const piso = k.mat("#f4f4f2", { rugoso: 0.5 });
  for (const s of [1, -1]) { // s=1: el baño real (z > Z), s=-1: el reflejado
    const zc = Z + s * D / 2;
    E.pon(k.bloque(W, 0.2, D, piso, 0, -0.1, zc));
    E.pon(k.bloque(0.3, H, D, pared, -W / 2, H / 2, zc)); E.pon(k.bloque(0.3, H, D, pared, W / 2, H / 2, zc));
    E.pon(k.bloque(W, 2.2, 0.1, azul, 0, 1.1, Z + s * 0.25));
    E.pon(k.bloque(4.2, 0.6, 2.2, k.mat("#ffffff"), 0, 3.4, Z + s * 1.2)); // lavamanos
    E.pon(k.bloque(0.3, 3.1, 0.4, k.mat("#ffffff"), 0, 1.6, Z + s * 0.6));
    E.pon(k.bloque(0.2, 0.6, 0.2, k.mat("#c0c6cc", { metal: 0.8, rugoso: 0.2 }), 0, 4.0, Z + s * 0.4));
  }
  E.pon(k.bloque(W, H, 0.3, pared, 0, H / 2, Z - D)); // fondo del baño reflejado
  // la pared con el hueco del espejo (x -2.6..2.6, y 4.4..9.6)
  E.pon(k.bloque(W / 2 - 2.6, H, 0.3, pared, -(2.6 + (W / 2 - 2.6) / 2), H / 2, Z)); E.pon(k.bloque(W / 2 - 2.6, H, 0.3, pared, 2.6 + (W / 2 - 2.6) / 2, H / 2, Z));
  E.pon(k.bloque(5.2, 4.4, 0.3, pared, 0, 2.2, Z)); E.pon(k.bloque(5.2, H - 9.6, 0.3, pared, 0, 9.6 + (H - 9.6) / 2, Z));
  const marco = k.mat("#c9a47a");
  E.pon(k.bloque(5.6, 0.3, 0.4, marco, 0, 4.35, Z)); E.pon(k.bloque(5.6, 0.3, 0.4, marco, 0, 9.65, Z));
  E.pon(k.bloque(0.3, 5.6, 0.4, marco, -2.75, 7, Z)); E.pon(k.bloque(0.3, 5.6, 0.4, marco, 2.75, 7, Z));
  E.pon(k.bloque(5.2, 5.2, 0.02, new THREE.MeshStandardMaterial({ color: "#dff4ff", transparent: true, opacity: 0.1, roughness: 0.02, metalness: 0.2 }), 0, 7, Z));
  k.luz(E, { pos: [0, 10, -2], color: "#fff6ea", fuerza: 70, alcance: 25 });
  k.luz(E, { pos: [0, 10, Z - 5], color: "#fff6ea", fuerza: 70, alcance: 25 });
  const cartel = k.letrero({ texto: "NIVEL 2", fondo: "#f2c94c", tinta: "#2a2d33", ancho: 3.2, alto: 1.1, brillo: 0.6 });
  E.pon(cartel);
  return {
    Z,
    // pone al real en pos (mirando al espejo) y a su reflejo en el lado opuesto
    poner(P, { pos, pose, cara = "normal", boca = 0, letrero = 0, t = 0 }) {
      P.poner({ pos, rumbo: Math.PI, pose, cara, boca });
      reflejo.poner({ pos: [pos[0], pos[1], 2 * Z - pos[2]], rumbo: 0, pose, cara, boca });
      const h = reflejo.donde("cabeza");
      cartel.position.set(h[0], h[1] + 1.9 + 0.12 * Math.sin(t * 3), h[2]); cartel.scale.setScalar(Math.max(0.001, letrero)); cartel.visible = letrero > 0.01;
    },
  };
}

// Pájaros que vuelan en círculo, siempre iguales. poner(t).
export function pajarosCirculo(E, { centro = [0, 14, 0], radio = 9, n = 7 } = {}) {
  const ps = Array.from({ length: n }, () => pajaro(E, [0, 0, 0]));
  return (t) => ps.forEach((p, i) => {
    const a = t * 1.3 + (i / n) * Math.PI * 2;
    p.g.position.set(centro[0] + Math.cos(a) * radio, centro[1] + 0.4 * Math.sin(a * 2), centro[2] + Math.sin(a) * radio);
    p.g.rotation.y = -a; p.g.scale.setScalar(1.4); p.aletea(t * 14);
  });
}

// Un señor que tropieza con la misma piedra, una y otra vez (cada «periodo» segundos vuelve al inicio, igualito).
export function senorBucle(E, { pos = [0, 0, 0], periodo = 1.1 } = {}) {
  const P = k.personaje(E, { ...k.ROPAS.padre, sombrero: { tipo: "casco", color: "#6b4226" } });
  E.pon(k.bloque(1.2, 0.6, 1.0, k.mat("#8a8f96", { rugoso: 0.9 }), pos[0] + 2.4, 0.3, pos[2]));
  return (t, t0) => {
    const u = (((t - t0) % periodo) + periodo) % periodo / periodo, n = Math.floor((t - t0) / periodo);
    const anda = Math.min(1, u / 0.55), cae = k.suave(k.tramo(u, 0.55, 0.8));
    P.poner({ pos: [pos[0] + 2.4 * anda + 0.8 * cae, 0, pos[2]], rumbo: Math.PI / 2, pose: cae > 0 ? { ...k.POSE_QUIETA, bi: [2.2 * cae, 0.4], bd: [2.2 * cae, 0.4] } : k.poseAnda(u * 14), cara: cae > 0 ? "susto" : "normal", tumbado: 0.95 * cae });
    return n;
  };
}

// Un teléfono en la mano (la pantalla se enciende). Devuelve { g, pantalla }.
export function telefono() {
  const g = new THREE.Group();
  g.add(k.bloque(0.75, 1.4, 0.12, k.mat("#1a1d24", { metal: 0.5, rugoso: 0.3 }), 0, 0, 0));
  const pantalla = k.mat("#bff2ff", { emite: 1.4, colorEmite: "#7fd8ff" });
  g.add(k.bloque(0.65, 1.25, 0.02, pantalla, 0, 0, 0.07));
  return { g, pantalla };
}

// ───────────── Parte 4 ─────────────
ROPA.viejo = { ...k.ROPAS.protagonista, pelo: { estilo: "canoso", color: "#d8d8d8" }, camisa: "#2a4f9a", mangas: "#2a4f9a" };

// Barba blanca para el «yo viejo».
export function barba(P) {
  const m = k.mat("#e4e4e4", { rugoso: 0.9 }), g = new THREE.Group();
  g.add(k.bloque(1.25, 0.55, 0.2, m, 0, 0.32, 0.66)); g.add(k.bloque(0.9, 0.35, 0.2, m, 0, 0.02, 0.62));
  for (const s of [-1, 1]) g.add(k.bloque(0.2, 0.7, 0.9, m, s * 0.62, 0.45, 0.25));
  g.add(k.bloque(0.7, 0.12, 0.12, m, 0, 0.62, 0.7));
  P.cab.add(g); return g;
}

// El botón dorado (en la muñeca izquierda, igual que el rojo).
export function botonDorado(P) {
  const b = boton(P, { grande: 1.1 });
  b.grupo.children[1].material = k.mat("#f2c94c", { emite: 1.2, colorEmite: "#ffcf40", metal: 0.6, rugoso: 0.25 });
  return b;
}

// Alguien que se deshace en cubitos: desde t0 se encoge y suelta cubos de sus colores que suben y se apagan.
// Devuelve (t) => para llamar cada fotograma después de ponerlo.
export function deshacer(E, P, t0, { colores, n = 26, semilla = 1 } = {}) {
  const r = k.azar(semilla), cubos = [];
  const cols = colores || [P.ropa?.camisa || "#2f6fd6", P.ropa?.piel || "#f2c9a0", P.ropa?.pantalon || "#23262d"];
  for (let i = 0; i < n; i++) {
    const c = k.bloque(0.35, 0.35, 0.35, k.mat(cols[i % cols.length], { emite: 0.4, colorEmite: cols[i % cols.length] }), 0, 0, 0);
    c.visible = false; E.pon(c);
    cubos.push({ c, o: [(r() - 0.5) * 1.8, r() * 5.5, (r() - 0.5) * 1.2], v: [(r() - 0.5) * 2.5, 2 + r() * 4, (r() - 0.5) * 2.5], g: r() * 6 });
  }
  return (t) => {
    const u = t - t0, s = Math.max(0, 1 - u / 0.35), base = P.objeto.position;
    P.objeto.visible = s > 0.01; if (s > 0.01 && s < 1) P.objeto.scale.set(s, s, s);
    for (const q of cubos) {
      const vis = u > 0 && u < 2.2; q.c.visible = vis; if (!vis) continue;
      q.c.position.set(base.x + q.o[0] + q.v[0] * u, q.o[1] * (1 - u * 0.1) + q.v[1] * u, base.z + q.o[2] + q.v[2] * u);
      q.c.rotation.set(q.g + u * 4, q.g * 2 + u * 3, 0); q.c.scale.setScalar(Math.max(0.001, 1 - u / 2.2));
    }
  };
}

// Un perro de bloques (beige con manchas cafés) que mueve la cola.
export function perro(E, pos) {
  const g = new THREE.Group(), pel = k.mat("#e3c08d", { rugoso: 0.9 }), cafe = k.mat("#7a4f32"), negro = k.mat("#1a1a1a");
  g.add(k.bloque(2.0, 1.0, 1.0, pel, 0, 1.3, 0));
  g.add(k.bloque(0.7, 0.4, 0.8, cafe, -0.3, 1.82, 0));
  const cab = new THREE.Group(); cab.position.set(1.15, 1.9, 0); g.add(cab);
  cab.add(k.bloque(0.9, 0.85, 0.85, pel, 0, 0, 0)); cab.add(k.bloque(0.45, 0.35, 0.5, pel, 0.55, -0.15, 0));
  cab.add(k.bloque(0.15, 0.15, 0.2, negro, 0.8, -0.05, 0));
  for (const s of [-1, 1]) { cab.add(k.bloque(0.1, 0.14, 0.14, negro, 0.46, 0.15, s * 0.22)); cab.add(k.bloque(0.25, 0.5, 0.15, cafe, -0.1, 0.45, s * 0.38)); }
  const patas = [[0.7, 0.3], [0.7, -0.3], [-0.7, 0.3], [-0.7, -0.3]].map(([x, z]) => { const p = k.bloque(0.3, 0.8, 0.3, pel, x, 0.4, z); g.add(p); return p; });
  const cola = new THREE.Group(); cola.position.set(-1.0, 1.6, 0); g.add(cola); cola.add(k.bloque(0.15, 0.7, 0.15, pel, 0, 0.3, 0));
  g.position.set(...pos); E.pon(g);
  return { objeto: g, ropa: { camisa: "#e3c08d", piel: "#7a4f32", pantalon: "#e3c08d" }, poner(t) { cola.rotation.x = Math.sin(t * 16) * 0.6; cab.rotation.z = 0.08 * Math.sin(t * 3); patas.forEach((p, i) => (p.rotation.z = 0)); } };
}

// El vacío de la caída: azul oscuro, con cubitos de código que suben a su alrededor. latir(t, y).
export function vacio(E) {
  const cols = ["#5fd0ff", "#4cff9a", "#ffffff", "#8e5bd6"], r = k.azar(21), cs = [];
  for (let i = 0; i < 220; i++) {
    const m = k.mat(cols[i % 4], { emite: 1.5, colorEmite: cols[i % 4] });
    const c = k.bloque(0.3 + r() * 0.5, 0.3 + r() * 0.5, 0.3 + r() * 0.5, m, 0, 0, 0); E.pon(c);
    const a = r() * Math.PI * 2, d = 10 + r() * 24; cs.push({ c, x: Math.cos(a) * d, z: Math.sin(a) * d, y: r() * 80, v: 6 + r() * 10 });
  }
  return (t, y0) => { for (const q of cs) { const y = y0 - 40 + ((q.y + t * q.v) % 80); q.c.position.set(q.x, y, q.z); q.c.rotation.set(t + q.y, t * 0.7, 0); } };
}

// La sala blanca infinita llena de puertas, cada una con su letrero «NIVEL n». Las primeras son puertas de verdad;
// las lejanas, bloques simples (para que haya miles sin que pese). Devuelve { puertas: [{ g, abrir, pos }] }.
export function salaPuertas(E, { filas = 40, cols = 30, paso = 7 } = {}) {
  E.pon(k.bloque(2000, 0.2, 2000, k.mat("#f7f9fb", { rugoso: 0.4 }), 0, -0.1, 0));
  const cerca = [], marco = k.mat("#ffffff"), hoja = k.mat("#f2f4f7"), lejos = k.mat("#e3e8ee");
  let n = 1;
  for (let f = 0; f < filas; f++) for (let c = -cols / 2; c < cols / 2; c++) {
    const x = c * paso + (f % 2) * paso / 2, z = -6 - f * paso; n++; const num = f * 7 + c + 4;
    if (f < 3 && Math.abs(c) <= 3) {
      const p = k.puerta({ pos: [x, 0, z], color: "#f4f4f4" }); E.pon(p);
      const luz = k.bloque(2.4, 4.6, 0.05, k.mat("#bff2ff", { emite: 2.2, colorEmite: "#7fe3ff" }), x, 2.3, z - 0.1); E.pon(luz);
      E.pon(k.letrero({ texto: `NIVEL ${num}`, fondo: num === 2 ? "#f2c94c" : "#2f6fd6", tinta: num === 2 ? "#2a2d33" : "#ffffff", ancho: 2.8, alto: 0.9, brillo: 0.5, pos: [x, 5.3, z + 0.05] }));
      cerca.push({ g: p, abrir: p.abrir, pos: [x, 0, z], num });
    } else {
      E.pon(k.bloque(2.8, 5, 0.4, marco, x, 2.5, z)); E.pon(k.bloque(2.4, 4.6, 0.1, hoja, x, 2.3, z + 0.2));
      E.pon(k.bloque(2.6, 0.8, 0.1, k.mat(num % 7 === 0 ? "#f2c94c" : "#2f6fd6"), x, 5.4, z + 0.22));
    }
  }
  return { puertas: cerca };
}

// ───────────── Parte 5 ─────────────
const R0 = k.ROPAS.protagonista;
ROPA.astronauta = { ...R0, camisa: "#f4f6f8", mangas: "#f4f6f8", pantalon: "#f4f6f8", zapatos: "#9aa3ad", detalle: null };
ROPA.chef = { ...k.ROPAS.chef, piel: R0.piel, pelo: R0.pelo };
ROPA.bebe = { ...k.ROPAS.bebe, piel: R0.piel, pelo: R0.pelo };
// Todos los «yo»: la misma cara y el mismo pelo, con otra vida.
const VIDAS = [ROPA.astronauta, ROPA.chef, { ...k.ROPAS.obrero, piel: R0.piel, pelo: R0.pelo }, { ...k.ROPAS.rico, piel: R0.piel, pelo: R0.pelo }, { ...k.ROPAS.medico, piel: R0.piel, pelo: R0.pelo }, { ...k.ROPAS.policia, piel: R0.piel, pelo: R0.pelo }, { ...R0, camisa: "#e8473b", mangas: "#e8473b" }, { ...R0, camisa: "#4caf50", mangas: "#4caf50" }, { ...k.ROPAS.deportista, piel: R0.piel, pelo: R0.pelo }, { ...R0, camisa: "#f2c94c", mangas: "#f2c94c" }];
export function casco(P) {
  const g = new THREE.Group();
  const vid = k.bloque(1.9, 1.8, 1.8, new THREE.MeshStandardMaterial({ color: "#cfeaff", transparent: true, opacity: 0.22, roughness: 0.05, depthWrite: false }), 0, 0.8, 0, 0.3);
  vid.renderOrder = 10; vid.castShadow = false; g.add(vid);
  g.add(k.bloque(2.0, 0.25, 1.9, k.mat("#d0d6dc"), 0, -0.05, 0));
  P.cab.add(g); P.tronco.add(k.bloque(1.5, 1.7, 0.6, k.mat("#c4ccd4"), 0, 1.05, -0.8)); P.tronco.add(k.bloque(0.8, 0.5, 0.1, k.mat("#e8473b"), 0, 1.1, 0.55));
}
export function otrosYo(E, n) {
  return Array.from({ length: n }, (_, i) => { const p = k.personaje(E, VIDAS[i % VIDAS.length]); if (i % VIDAS.length === 0) casco(p); return p; });
}
// Barba corta que deja ver la boca al hablar.
export function barbaCorta(P) {
  const m = k.mat("#e4e4e4", { rugoso: 0.9 }), g = new THREE.Group();
  g.add(k.bloque(1.2, 0.34, 0.2, m, 0, 0.1, 0.62)); g.add(k.bloque(0.8, 0.35, 0.2, m, 0, -0.15, 0.6));
  for (const s of [-1, 1]) g.add(k.bloque(0.16, 0.6, 0.7, m, s * 0.62, 0.35, 0.3));
  P.cab.add(g);
}
// Disco dorado suelto (el botón que pasa de una mano a otra).
export function disco(E) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.54, 0.14, 28), k.mat("#2a2d33", { metal: 0.6, rugoso: 0.4 })));
  const o = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.4, 0.22, 28), k.mat("#f2c94c", { emite: 0.9, colorEmite: "#ffb820", metal: 0.4, rugoso: 0.3 })); o.position.y = 0.14; g.add(o);
  E.pon(g); return g;
}
// El borde de la sala: el piso blanco se corta en z=0 y debajo todo es negro.
export function borde(E) {
  E.pon(k.bloque(300, 3, 200, k.mat("#f7f9fb", { rugoso: 0.4 }), 0, -1.5, -100));
  E.pon(k.bloque(300, 0.12, 0.5, k.mat("#5fd0ff", { emite: 1.3, colorEmite: "#5fd0ff" }), 0, 0.02, -0.25));
  for (let f = 0; f < 5; f++) for (let c = -6; c <= 6; c++) { const x = c * 7 + (f % 2) * 3.5, z = -24 - f * 7; E.pon(k.bloque(3.4, 6, 0.4, k.mat("#dfe3e6"), x, 3, z)); E.pon(k.bloque(3.4, 0.9, 0.3, k.mat("#4a7fd0"), x, 6.8, z)); }
  const negro = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshBasicMaterial({ color: "#04050c", fog: false }));
  negro.rotation.x = -Math.PI / 2; negro.position.set(0, -45, 0); E.pon(negro);
  const r = k.azar(5);
  for (let i = 0; i < 90; i++) E.pon(k.bloque(0.5, 0.5, 0.5, k.mat("#5fd0ff", { emite: 1.4, colorEmite: "#5fd0ff" }), (r() - 0.5) * 90, -8 - r() * 34, 3 + r() * 70));
}
// La cocina, clara, con la mesa y el desayuno.
export function cocina(E) {
  E.pon(k.cuarto({ ancho: 24, fondo: 18, alto: 17, pared: "#fff1cf", piso: "baldosa" }));
  E.pon(k.bloque(9, 3, 2, k.mat("#ffffff"), -7, 1.5, -7.6)); E.pon(k.bloque(9.2, 0.2, 2.2, k.mat("#8fd0c0"), -7, 3.1, -7.6));
  E.pon(k.bloque(9, 2.2, 1.2, k.mat("#8fd0c0"), -7, 8, -8.2)); E.pon(k.bloque(3, 7.5, 2.4, k.mat("#dfe6ec", { metal: 0.3, rugoso: 0.3 }), 9.5, 3.75, -7.4));
  E.pon(k.mesa({ pos: [0, 0, 0], redonda: false, ancho: 6, fondo: 3 })); E.pon(k.silla({ pos: [1.4, 0, -2.2] }));
  E.pon(k.cilindro(0.25, 0.2, 0.7, "#ff9d2e", 2.4, 2.75, 0.3, 14));
  k.luz(E, { pos: [0, 9.5, 3], color: "#fff2dc", fuerza: 80, alcance: 30 });
  const plato = new THREE.Group();
  plato.add(k.cilindro(0.8, 0.6, 0.12, "#ffffff", 0, 0, 0, 24)); plato.add(k.cilindro(0.42, 0.45, 0.08, "#fffdf5", -0.15, 0.1, 0, 16)); plato.add(k.cilindro(0.17, 0.18, 0.1, "#ffb820", -0.15, 0.16, 0, 14)); plato.add(k.bloque(0.7, 0.1, 0.2, k.mat("#b5442e"), 0.2, 0.12, 0.35));
  E.pon(plato); return { plato };
}

// ───────────── Parte 6 (tenebrosa) ─────────────
// Interior de noche: luz de luna azul muy baja; lo demás lo ponen las luces de cada escena.
export function oscuro(o = {}) {
  const E = k.escena({ cielo: { ...k.CIELOS.interior, arriba: "#05070d", horizonte: "#070a12", abajo: "#05070d", niebla: "#05070d", colorSol: "#8fb0ff", cieloLuz: "#5a78b8", sueloLuz: "#10131c", fuerzaSol: o.luna ?? 0.35, ambiente: o.ambiente ?? 0.5, exposicion: 1.15 }, niebla: [o.n0 ?? 18, o.n1 ?? 70], post: { bloom: 0.55, vineta: 0.5, saturacion: 1.05, calidez: 0 } });
  return E;
}
export function cocinaNoche(E) {
  E.pon(k.cuarto({ ancho: 24, fondo: 18, alto: 17, pared: "#a9a58c", piso: "baldosa", noche: true }));
  E.pon(k.bloque(9, 3, 2, k.mat("#c8c8c0"), -7, 1.5, -7.6)); E.pon(k.bloque(9.2, 0.2, 2.2, k.mat("#4f7a70"), -7, 3.1, -7.6));
  E.pon(k.bloque(9, 2.2, 1.2, k.mat("#4f7a70"), -7, 8, -8.2)); E.pon(k.bloque(3, 7.5, 2.4, k.mat("#8a9298", { metal: 0.3, rugoso: 0.3 }), 9.5, 3.75, -7.4));
  E.pon(k.mesa({ pos: [0, 0, 0], redonda: false, ancho: 6, fondo: 3 }));
  // foco colgante sobre la mesa
  const mF = k.mat("#ffe2a8", { emite: 1.6, colorEmite: "#ffcf80" }), G = new THREE.Group(); G.position.set(0, 9.4, -0.6); E.pon(G);
  G.add(k.cilindro(0.05, 0.05, 8, "#222222", 0, 4, 0, 6)); G.add(k.cilindro(0.35, 1.0, 0.7, k.mat("#2b2f36"), 0, 0.2, 0, 16));
  const bombilla = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), mF); bombilla.position.y = -0.2; G.add(bombilla);
  const L = k.luz(E, { pos: [0, 8.6, 0.2], color: "#ffc67a", fuerza: 90, alcance: 26, sombra: true });
  const plato = new THREE.Group(), cubos = [], r = k.azar(8);
  plato.add(k.cilindro(0.95, 0.7, 0.12, "#f4f4f4", 0, 0, 0, 24));
  const col = ["#ff4a4a", "#4cff9a", "#5fd0ff", "#f2c94c", "#b15bff", "#ffffff"];
  for (let i = 0; i < 34; i++) { const b = k.bloque(0.18, 0.18, 0.18, k.mat(col[i % 6], { emite: 0.35, colorEmite: col[i % 6] })); const a = r() * 6.28, d = Math.sqrt(r()) * 0.6; b.userData = { x: Math.cos(a) * d, z: Math.sin(a) * d, y: 0.16 + (0.6 - d) * r() * 0.9, f: r() * 6 }; plato.add(b); cubos.push(b); }
  plato.position.set(0.3, 2.48, 0.5); E.pon(plato);
  return { L, plato, luz(u) { L.intensity = 90 * u; mF.emissiveIntensity = 1.6 * u; }, comida(t, loco = 1) { for (const b of cubos) { const q = b.userData, s = Math.floor(t * 9 + q.f * 3) % 7 === 0 ? 1 : 0; b.position.set(q.x + s * 0.12 * loco, q.y + loco * 0.07 * Math.sin(t * 7 + q.f), q.z); b.rotation.y = q.f + t * 0.8 * loco; } } };
}
// Su cuarto de noche, con la puerta grande al centro y luz roja por las rendijas.
export function cuartoNoche(E) {
  E.pon(k.cuarto({ ancho: 26, fondo: 20, alto: 17, pared: "#71809a", piso: "madera", ventana: false }));
  E.pon(k.bloque(5.2, 7.6, 0.2, k.mat("#ff1a1a", { emite: 1.6, colorEmite: "#ff1a1a" }), 0, 3.9, -9.72));
  const P = new THREE.Group(); P.position.set(-2.3, 0.22, -9.35); E.pon(P);
  const m = k.mat("#5a3a26", { rugoso: 0.85 }); P.add(k.bloque(4.6, 7.1, 0.3, m, 2.3, 3.55, 0));
  for (const y of [2, 5.2]) P.add(k.bloque(3.4, 2.3, 0.12, k.mat("#4a2e1d"), 2.3, y, 0.16));
  P.add(k.esfera ? k.esfera(0.2, k.mat("#d8b04a", { metal: 0.8, rugoso: 0.3 }), 4.15, 3.5, 0.35) : k.bloque(0.3, 0.3, 0.3, k.mat("#d8b04a"), 4.15, 3.5, 0.35));
  for (const s of [-1, 1]) E.pon(k.bloque(0.5, 8, 0.6, k.mat("#2f2118"), s * 2.75, 4, -9.5)); E.pon(k.bloque(6, 0.5, 0.6, k.mat("#2f2118"), 0, 7.95, -9.5));
  const roja = k.luz(E, { pos: [0, 0.6, -8.2], color: "#ff2a2a", fuerza: 12, alcance: 12 });
  return { roja, abrir(u) { P.rotation.y = -1.5 * u; }, golpe(g) { P.position.z = -9.35 + 0.16 * g; P.rotation.y = -0.035 * g; } };
}
// Debajo de la cama: tablas arriba, patas, piso, colcha colgando. Las cabezas se apoyan en el piso.
export function bajoCama(E) {
  E.pon(k.bloque(60, 0.2, 60, k.mat("#6b4c33", { rugoso: 0.9 }), 0, -0.1, 0));
  E.pon(k.bloque(13, 0.5, 9, k.mat("#4a3020"), 0, 2.75, -3)); for (let i = 0; i < 6; i++) E.pon(k.bloque(0.5, 0.2, 9, k.mat("#2f1e13"), -5.2 + i * 2.1, 2.45, -3));
  for (const s of [-1, 1]) { E.pon(k.bloque(0.7, 2.6, 0.7, k.mat("#3a2417"), s * 6, 1.3, 1)); E.pon(k.bloque(0.7, 2.6, 0.7, k.mat("#3a2417"), s * 6, 1.3, -7)); }
  E.pon(k.bloque(13.4, 1.2, 9.4, k.mat("#2f5fa8"), 0, 3.5, -3, 0.2)); E.pon(k.bloque(60, 20, 0.3, k.mat("#3a4358"), 0, 10, -9));
}
// Alguien acostado boca abajo, con la cara hacia la cámara (la cabeza sobre el piso y la espalda detrás).
export function acostado(E, ropa) {
  const p = k.personaje(E, ropa), g = new THREE.Group(), az = k.mat(ropa.camisa ?? "#1f6fd6"), pi = k.mat(ropa.piel ?? "#f2c9a0");
  g.add(k.bloque(1.9, 0.95, 3.6, az, 0, 0.5, -2.4, 0.15)); const manos = [-1, 1].map((s) => { const m = k.bloque(0.75, 0.6, 0.8, pi, s * 1.25, 0.32, 0.5, 0.12); g.add(m); g.add(k.bloque(0.75, 0.7, 1.5, az, s * 1.3, 0.36, -0.6, 0.12)); return m; });
  E.pon(g);
  return { p, manos, poner({ pos, giro = 0, ...q }) { p.poner({ pos: [pos[0], (pos[1] ?? 0) - 3.95, pos[2]], rumbo: giro, pose: { ...k.POSE_QUIETA, cab: q.cab ?? [0, 0, 0] }, ...q }); g.position.set(...pos); g.rotation.y = giro; } };
}

// La sombra: alguien sin rostro reconocible hasta que se enciende la luz.
const NEG = "#1c2440";
ROPA.sombra = { ...ROPA.prota, piel: NEG, camisa: "#141a30", mangas: "#141a30", pantalon: "#0c0f1c", detalle: null, pelo: { ...(ROPA.prota.pelo || {}), color: "#10142a" } };

// ───────────── Parte 7 (acción) ─────────────
// Muchos cubos a la vez y baratos. fn(i, t) → [x, y, z, tamaño, giro]. Se mueve llamando a la función devuelta con t.
export function cubos(E, n, colores, fn, o = {}) {
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.7, emissive: o.emite ?? "#000000", emissiveIntensity: o.fuerza ?? 1 }), n);
  const c = new THREE.Color(), d = new THREE.Object3D(); m.frustumCulled = false; m.castShadow = o.sombra ?? true;
  for (let i = 0; i < n; i++) m.setColorAt(i, c.set(colores[i % colores.length]));
  E.pon(m);
  return (t) => { for (let i = 0; i < n; i++) { const [x, y, z, s, g = 0] = fn(i, t); d.position.set(x, y, z); d.scale.setScalar(Math.max(0.0001, s)); d.rotation.set(g, g * 1.3, g * 0.7); d.updateMatrix(); m.setMatrixAt(i, d.matrix); } m.instanceMatrix.needsUpdate = true; };
}
// Estallido de trozos desde un punto en el segundo «en», con gravedad. dir: hacia dónde empuja.
export function trozos(E, { en, centro = [0, 3, 0], n = 60, colores = ["#8a5a3c", "#5a3a26"], fuerza = 9, tam = 0.4, dir = [0, 0.3, 1], grav = 14, caja = [2, 3, 0.4], semilla = 3, emite, piso = 0 }) {
  const r = k.azar(semilla), P = Array.from({ length: n }, () => ({ p: caja.map((c) => (r() - 0.5) * 2 * c), v: [0, 1, 2].map((a) => dir[a] * fuerza * (0.5 + r()) + (r() - 0.5) * fuerza * 0.9), s: tam * (0.35 + r()), g: (r() - 0.5) * 12 }));
  return cubos(E, n, colores, (i, t) => { const q = P[i], u = t - en; if (u < 0) return [0, -99, 0, 0]; const y = centro[1] + q.p[1] + q.v[1] * u - grav * u * u / 2; return [centro[0] + q.p[0] + q.v[0] * u, Math.max(piso + q.s / 2, y), centro[2] + q.p[2] + q.v[2] * u, q.s, q.g * u]; }, { emite });
}
// Escena de día roto: cielo naranja, luminoso y dramático.
export function cieloRoto(o = {}) {
  return k.escena({ cielo: { ...k.CIELOS.atardecer, arriba: "#3b3f92", horizonte: "#ff8a4a", abajo: "#ffb070", ambiente: 2.3, fuerzaSol: 2.6, colorSol: "#ffdcb4", cieloLuz: "#ffe6da", sueloLuz: "#b08a80", sol: [-0.4, 0.5, 0.75], niebla: "#f2a07a", ...(o.cielo || {}) }, niebla: o.niebla ?? [70, 420], post: { bloom: 0.45, vineta: 0.3, saturacion: 1.2, calidez: 0.4 } });
}
const COLS = ["#5aa6e8", "#f2c94c", "#e8735a", "#7fd0a0", "#c79bf0", "#f0f0ea", "#ff9d5c"];
// La ciudad: una avenida a lo largo de z con edificios que se desarman en cubos hacia el cielo.
export function ciudadRota(E, { filas = 9, paso = 19, z0 = 16, n = 520, semilla = 6 } = {}) {
  const r = k.azar(semilla), ed = [];
  E.pon(k.suelo({ tam: 900, color: "#8f8a86" })); E.pon(k.calle({ largo: 500, ancho: 14, pos: [0, 0.02, -120] }));
  for (let f = 0; f < filas; f++) for (const s of [-1, 1]) {
    const alto = 20 + r() * 30, ancho = 12 + r() * 3, color = COLS[Math.floor(r() * COLS.length)], g = k.edificio({ ancho, alto, fondo: 13, color, semilla: f * 2 + (s > 0 ? 1 : 0) }), P = new THREE.Group();
    const x = s * (18 + r() * 3), z = z0 - f * paso; P.position.set(x, 0, z); P.rotation.z = -s * r() * 0.07; g.rotation.y = -s * Math.PI / 2; P.add(g); E.pon(P); ed.push({ g: P, x, z, alto, ancho, s, color });
  }
  const Q = Array.from({ length: n }, () => { const e = ed[Math.floor(r() * ed.length)]; return { x: e.x + (r() - 0.5) * 15, z: e.z + (r() - 0.5) * 14, y: e.alto * (0.55 + r() * 0.5), v: 3 + r() * 7, f: r() * 9, s: 0.7 + r() * 1.9, g: (r() - 0.5) * 2 }; });
  const sube = cubos(E, n, COLS, (i, t) => { const q = Q[i], u = ((t * q.v + q.f * 7) % 46); return [q.x + Math.sin(u * 0.2 + q.f) * 2, q.y + u, q.z, q.s * Math.min(1, u / 2) * (1 - u / 50), q.g * t]; });
  return { ed, tick: sube };
}
// La moto (mira a +z). rueda(d) gira las ruedas; el piloto se sienta en y = asiento.
export function moto(E) {
  const g = new THREE.Group(), rojo = k.mat("#ff3b30", { metal: 0.4, rugoso: 0.25 }), neg = k.mat("#1b1d22", { metal: 0.4, rugoso: 0.5 }), ruedas = [];
  for (const z of [-1.75, 1.75]) { const w = new THREE.Group(), n = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.26, 12, 26), k.mat("#15161a", { rugoso: 0.9 })); n.rotation.y = Math.PI / 2; w.add(n); w.add(k.bloque(0.12, 1.3, 0.16, k.mat("#d0d4da", { metal: 0.8, rugoso: 0.2 }))); w.add(k.bloque(0.12, 0.16, 1.3, k.mat("#d0d4da", { metal: 0.8, rugoso: 0.2 }))); w.position.set(0, 1.05, z); g.add(w); ruedas.push(w); }
  g.add(k.bloque(0.7, 0.7, 2.2, neg, 0, 1.2, 0)); g.add(k.bloque(0.95, 0.75, 1.5, rojo, 0, 1.95, 0.75, 0.2)); g.add(k.bloque(0.8, 0.3, 1.7, neg, 0, 1.95, -0.8, 0.1)); g.add(k.bloque(0.6, 0.4, 0.8, rojo, 0, 2.1, -1.75, 0.1));
  g.add(k.bloque(2.0, 0.14, 0.14, neg, 0, 2.75, 1.35)); g.add(k.bloque(0.7, 0.6, 0.3, rojo, 0, 2.4, 1.75, 0.1)); g.add(k.bloque(0.45, 0.35, 0.1, k.mat("#fffbe0", { emite: 2.2, colorEmite: "#fff2b0" }), 0, 2.4, 1.93));
  for (const s of [-1, 1]) { g.add(k.bloque(0.14, 1.7, 0.16, neg, s * 0.32, 1.75, 1.7)); g.add(k.bloque(0.24, 0.24, 1.6, k.mat("#c8ccd2", { metal: 0.9, rugoso: 0.2 }), s * 0.5, 0.95, -1.2)); }
  E.pon(g); return { g, rueda(d) { for (const w of ruedas) w.rotation.x = d / 1.05; } };
}
export const poseMoto = (t = 0) => ({ ...k.poseSentado(), bi: [1.25, -0.05], bd: [1.25, -0.05], tronco: 0.22, cab: [0, -0.15 + 0.03 * Math.sin(t * 20), 0] });
// La horda: unos cuantos de verdad delante y cientos de siluetas detrás, todos con los ojos encendidos. Corre hacia +z.
export function horda(E, { n = 9, lejos = 220, ancho = 13, fondo = 90, semilla = 12 } = {}) {
  const r = k.azar(semilla), P = Array.from({ length: n }, (_, i) => ({ p: k.personaje(E, k.ropaAlAzar(r)), x: ((i % 5) - 2) * ancho / 5 + (r() - 0.5), z: -Math.floor(i / 5) * 3.6 - r() * 1.5, f: r() * 6 }));
  const L = Array.from({ length: lejos }, () => ({ x: (r() - 0.5) * ancho * 1.25, z: -8 - r() * fondo, f: r() * 6 }));
  const y = (q, t) => Math.abs(Math.sin(t * 9 + q.f)) * 0.5, H = { v: 0 };
  const cu = cubos(E, lejos * 2, ["#2b2340", "#3a2030", "#22304a", "#40302a"], (i, t) => { const q = L[i % lejos]; return i < lejos ? [q.x, 1.6 + y(q, t), H.v + q.z, 2.1] : [q.x, 3.7 + y(q, t), H.v + q.z, 1.35]; });
  const oj = cubos(E, lejos * 2, ["#ff2a1a"], (i, t) => { const q = L[i % lejos]; return [q.x + (i < lejos ? -0.32 : 0.32), 3.85 + y(q, t), H.v + q.z + 0.68, 0.3]; }, { emite: "#ff2a1a", fuerza: 2.6, sombra: false });
  return (t, z) => { H.v = z; P.forEach((q) => q.p.poner({ pos: [q.x, 0, z + q.z], rumbo: 0, pose: k.poseCorre(t * 11 + q.f, 1.15), cara: "grita", boca: 0.7, ojosRojos: true })); cu(t); oj(t); };
}
// El puente partido a lo largo de z: hueco de z=0 a z=24. cae(t, t0) tira el tramo del medio.
export function puenteRoto(E) {
  const gris = k.mat("#8d8f96", { rugoso: 0.8 }), rojo = k.mat("#d8483a", { rugoso: 0.6 }), T = [], asf = k.mat("#4a4c54", { rugoso: 0.9 });
  const tramo = (z, l) => { const g = new THREE.Group(); g.add(k.bloque(13, 1.4, l, gris, 0, -0.75, 0)); g.add(k.bloque(11, 0.1, l, asf, 0, 0, 0)); g.add(k.bloque(0.3, 0.12, l * 0.5, k.mat("#ffffff"), 0, 0.05, 0)); for (const s of [-1, 1]) g.add(k.bloque(0.5, 1.6, l, rojo, s * 6.2, 0.7, 0)); g.position.z = z; E.pon(g); return g; };
  tramo(-60, 120); tramo(84, 120);
  for (let i = 0; i < 4; i++) T.push({ g: tramo(3 + i * 6, 5.9), d: [0.1, 0, 0.05, 0.22][i], r: [0.5, -0.4, 0.7, -0.6][i] });
  for (const z of [-22, 46]) for (const s of [-1, 1]) { E.pon(k.bloque(1.8, 70, 1.8, rojo, s * 7.6, 0, z)); if (s > 0) E.pon(k.bloque(17, 1.8, 1.8, rojo, 0, 26, z)); for (let i = 1; i < 7; i++) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1, 6), rojo); const y0 = 33, zz = z + (z < 0 ? -1 : 1) * i * 8; const L = Math.hypot(y0, zz - z); a.scale.y = L; a.position.set(s * 6.8, y0 / 2, (z + zz) / 2); a.rotation.x = Math.atan2(zz - z, -y0); E.pon(a); } }
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), k.mat("#2f7fb8", { rugoso: 0.25, metal: 0.2 })); mar.rotation.x = -Math.PI / 2; mar.position.y = -34; E.pon(mar);
  return { cae(t, t0) { for (const q of T) { const u = Math.max(0, t - t0 - q.d); q.g.position.y = -9 * u * u; q.g.rotation.x = q.r * u; q.g.rotation.z = q.r * 0.6 * u; } } };
}
// Explanada del otro lado: césped seco, escombros y skyline roto al fondo.
export function explanada(E, { semilla = 9 } = {}) {
  const r = k.azar(semilla); E.pon(k.suelo({ tam: 900, color: "#a98f78" }));
  for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = 13 + r() * 40, s = 0.5 + r() * 2.4, b = k.bloque(s, s, s, k.mat(COLS[i % 7], { rugoso: 0.8 }), Math.cos(a) * d, s * 0.35, Math.sin(a) * d); b.rotation.set(r(), r() * 3, r()); E.pon(b); }
  for (let i = 0; i < 22; i++) { const a = i / 22 * 6.28 + r() * 0.1, al = 22 + r() * 40, g = k.edificio({ ancho: 13, alto: al, fondo: 12, color: COLS[i % 7], semilla: i }); g.position.set(Math.cos(a) * 105, -1, Math.sin(a) * 105); g.rotation.set((r() - 0.5) * 0.25, r() * 3, (r() - 0.5) * 0.35); E.pon(g); }
  const Q = Array.from({ length: 260 }, () => { const a = r() * 6.28, d = 30 + r() * 80; return { x: Math.cos(a) * d, z: Math.sin(a) * d, f: r() * 50, v: 3 + r() * 6, s: 0.6 + r() * 1.8, g: (r() - 0.5) * 2 }; });
  return cubos(E, 260, COLS, (i, t) => { const q = Q[i], u = (t * q.v + q.f) % 55; return [q.x, u, q.z, q.s * (1 - u / 56), q.g * t]; });
}
// Rayo de energía de a a b (0-1 = cuánto ha avanzado).
export function rayo(E, color = "#ff2a1a") {
  const g = new THREE.Group(), n = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1, 14), new THREE.MeshBasicMaterial({ color: "#fff0e8" })), h = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1, 18), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
  const b = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: "#ffd8cc" })); g.add(n); g.add(h); E.pon(g); E.pon(b); const L = k.luz(E, { color, fuerza: 0, alcance: 30 });
  return (a, z, u, t = 0, gordo = 1) => { const A = new THREE.Vector3(...a), D = new THREE.Vector3(...z).sub(A), l = D.length() * u; g.visible = b.visible = u > 0; if (u <= 0) { L.intensity = 0; return; } D.normalize(); g.position.copy(A).addScaledVector(D, l / 2); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D); const p = gordo * (1 + 0.18 * Math.sin(t * 60)); g.scale.set(p, l, p); b.position.copy(A).addScaledVector(D, l); b.scale.setScalar(0.8 * p); L.position.copy(b.position); L.intensity = 120; };
}
export function botonAzul(P) { const b = boton(P); const m = k.mat("#2f8bff", { emite: 1, colorEmite: "#2f8bff", rugoso: 0.3 }).clone(); b.grupo.children[1].material = m; const p0 = b.poner; return { ...b, poner(q = {}) { p0.call(b, q); m.emissiveIntensity = q.brillo ?? 1; b.grupo.scale.setScalar(Math.max(0.001, q.crece ?? 1)); } }; }
export function anillo(E, color = "#5fb8ff") { const m = new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), a = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 10, 60), m); a.rotation.x = Math.PI / 2; E.pon(a); return (pos, r, op) => { a.position.set(...pos); a.scale.set(r, r, 6); m.opacity = op; a.visible = op > 0.01; }; }

// ───────────── Parte 8 (batalla) ─────────────
// Espada de luz para la mano derecha. crece(u) 0-1.
export function espada(P) {
  const g = new THREE.Group(), h = new THREE.Group(); g.add(k.bloque(0.22, 0.22, 0.9, k.mat("#2a2d33", { metal: 0.7, rugoso: 0.3 }), 0, 0, 0)); g.add(k.bloque(0.9, 0.2, 0.2, k.mat("#f2c94c", { metal: 0.6, rugoso: 0.3 }), 0, 0, 0.5));
  h.add(k.bloque(0.26, 0.12, 4.2, k.mat("#eaf6ff", { emite: 2.2, colorEmite: "#7fc8ff" }), 0, 0, 2.1)); const a = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 4.5), new THREE.MeshBasicMaterial({ color: "#3f9bff", transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false })); a.position.z = 2.15; h.add(a); h.position.z = 0.6; g.add(h);
  g.rotation.x = 0.45; P.sostener(g, 1, [0, -1.95, 0.2]);
  return (u = 1) => { h.scale.set(1, 1, Math.max(0.001, u)); h.visible = u > 0.01; };
}
// Botón rojo en la frente del doble. brillo; roto = ya no está.
export function botonFrente(P) {
  const g = new THREE.Group(), m = k.mat("#ff2a2a", { emite: 1.2, colorEmite: "#ff2a2a", rugoso: 0.3 }).clone(); g.position.set(0, 1.2, 0.74); g.rotation.x = Math.PI / 2; P.cab.add(g);
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.3, 0.12, 24), k.mat("#2a2d33", { metal: 0.6, rugoso: 0.4 }))); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.16, 24), m); b.position.y = 0.1; g.add(b);
  return (brillo = 1.2, roto = false) => { m.emissiveIntensity = brillo; g.visible = !roto; };
}
// Enemigos sueltos congelados en plena carrera (algunos en el aire). [{p, x, y, z}]
export function congelados(E, sitios, semilla = 21) {
  const r = k.azar(semilla);
  return sitios.map(([x, y, z, rumbo = 0], i) => { const p = k.personaje(E, k.ropaAlAzar(r)), f = r() * 6; p.poner({ pos: [x, y, z], rumbo, pose: y > 0.3 ? { ...k.poseBrazosArriba(0.6, f), pi: [1.0, 0.2], pd: [-0.5, 0.2] } : k.poseCorre(f, 1.2), cara: "grita", boca: 0.7, ojosRojos: true }); return { p, x, y, z }; });
}
// Estela azul detrás de alguien que corre.
export function estela(E, n = 5) {
  const M = Array.from({ length: n }, (_, i) => { const a = new THREE.Mesh(new THREE.BoxGeometry(1.6, 4.6, 1), new THREE.MeshBasicMaterial({ color: "#4fa8ff", transparent: true, opacity: 0.3 * (1 - i / n), blending: THREE.AdditiveBlending, depthWrite: false })); E.pon(a); return a; });
  return (pos, dir, sep = 1.3) => M.forEach((a, i) => { a.position.set(pos[0] - dir[0] * sep * (i + 1), (pos[1] || 0) + 2.7, pos[2] - dir[2] * sep * (i + 1)); });
}
// El Jugador 2: traje oscuro, gafas verdes brillantes.
ROPA.jugador2 = { ...ROPA.prota, camisa: "#1d2230", mangas: "#1d2230", pantalon: "#14161d", zapatos: "#4cff9a", detalle: null, pelo: { estilo: "corto", color: "#0e0f14" } };
export function visor(P) { const m = k.mat("#4cff9a", { emite: 2.2, colorEmite: "#4cff9a" }); P.cab.add(k.bloque(1.44, 0.42, 0.2, m, 0, 0.84, 0.68)); P.cab.add(k.bloque(1.5, 0.14, 1.3, k.mat("#14161d"), 0, 0.84, 0)); P.tronco.add(k.bloque(0.5, 0.5, 0.1, m, 0, 1.2, 0.53)); }

// ───────────── Parte 9 (el barrio que no existe) ─────────────
ROPA.luna = { ...k.ROPAS.nina, camisa: "#b79af2", pantalon: "#b79af2", zapatos: "#ffffff", pelo: { estilo: "coletas", color: "#6b4226" } };
ROPA.vecino = { ...k.ROPAS.comun, piel: "#e0b896", camisa: "#6b5638", mangas: "#6b5638", pantalon: "#3a3228", zapatos: "#2a2018", detalle: "remiendo", pelo: { estilo: "canoso", color: "#d8d8d8" } };
ROPA.padreJ = { ...ROPA.jugador2, pelo: { estilo: "peinado", color: "#5a3520" } };
// Noche morada de cuento, con luna enorme.
export function nocheB(o = {}) {
  const E = k.escena({ cielo: { ...k.CIELOS.interior, arriba: "#15123a", horizonte: "#7a4a9a", abajo: "#2a2148", niebla: "#4a3870", colorSol: "#c4ccff", cieloLuz: "#a39df0", sueloLuz: "#4a3f6a", fuerzaSol: o.sol ?? 2.4, ambiente: o.ambiente ?? 2.3, exposicion: 1.15 }, niebla: [o.n0 ?? 45, o.n1 ?? 190], post: { bloom: 0.55, vineta: 0.45, saturacion: 1.12, calidez: 0 } });
  if (o.luna !== false) { const [x, y, z] = o.luna ?? [16, 62, -170], l = new THREE.Mesh(new THREE.SphereGeometry(o.rl ?? 19, 32, 20), new THREE.MeshBasicMaterial({ color: "#fff3d0", fog: false })); l.position.set(x, y, z); E.pon(l); }
  return E;
}
// Casa torcida de dos pisos: las ventanas de arriba parecen ojos. Frente en +z. luz(v): 0 apagada … 1 encendida.
export function casaTorcida({ semilla = 1, color, pisos = 2, puerta = true } = {}) {
  const r = k.azar(semilla * 7 + 3), g = new THREE.Group(), W = 10 + r() * 1.6, D = 9, H = 7.4, s0 = r() < 0.5 ? -1 : 1;
  const c = color ?? k.elige(r, ["#a583d8", "#6fb0c0", "#d87a90", "#8fa6e8", "#c8a968", "#82bf92"]), pared = k.mat("#ffffff", { mapa: k.texMadera([1, 5], c), rugoso: 0.9 }), marco = k.mat("#2a2036", { rugoso: 0.8 });
  const vid = k.matPropio("#ffd98a", { emite: 1.5, colorEmite: "#ffae42" });
  const vent = (p, x, y, w, h, a) => { const q = new THREE.Group(); q.position.set(x, y, D / 2 + 0.05); q.rotation.z = a; q.add(k.bloque(w + 0.5, h + 0.5, 0.25, marco)); q.add(k.bloque(w, h, 0.32, vid)); q.add(k.bloque(0.16, h, 0.4, marco)); q.add(k.bloque(w, 0.16, 0.4, marco)); p.add(q); };
  let p = g, incl = 0;
  for (let i = 0; i < pisos; i++) {
    const q = new THREE.Group(), w = W * (1 + i * 0.12); q.position.set(i ? s0 * 0.5 : 0, i ? H - 0.15 : 0, 0); q.rotation.z = i ? -s0 * (0.05 + r() * 0.05) : s0 * 0.02; p.add(q); p = q;
    q.add(k.bloque(w, H, D + i * 0.7, pared, 0, H / 2, 0)); q.add(k.bloque(w + 0.5, 0.5, D + i * 0.7 + 0.5, marco, 0, H, 0));
    for (const s of [-1, 1]) q.add(k.bloque(0.5, H, 0.5, marco, s * w / 2, H / 2, D / 2 + i * 0.35));
    if (!i) for (const s of [-1, 1]) vent(q, s * 3.7, 4.1, 1.5, 2.6, s * 0.03); else for (const s of [-1, 1]) { vent(q, s * 2.7, 3.9, 2.5, 2.8, -s * 0.16); q.children.at(-1).position.z += 0.35; }
  }
  const te = new THREE.Mesh(new THREE.CylinderGeometry(0.15, W * 0.86, 9.5, 4), k.mat("#ffffff", { mapa: k.texTejas([6, 3], k.elige(r, ["#3a2f5a", "#4a2a3f", "#2f3f5a"])), plano: true })); te.rotation.y = Math.PI / 4; te.castShadow = true; const tg = new THREE.Group(); tg.position.set(0, H + 4.8, 0); tg.rotation.z = -s0 * 0.07; tg.add(te); p.add(tg);
  const ch = k.bloque(1.4, 5.5, 1.4, k.mat("#ffffff", { mapa: k.texLadrillo([1, 3], "#6a4550") }), s0 * 3.2, H + 4, -1); ch.rotation.z = s0 * 0.12; p.add(ch);
  // puerta, porche y escalón
  const hoja = new THREE.Group(), hueco = k.matPropio("#0a0712", { emite: 0, colorEmite: "#ffae42" }); g.add(k.bloque(4, 6.5, 0.3, marco, 0, 3.25, D / 2 + 0.05)); g.add(k.bloque(3.3, 6, 0.36, hueco, 0, 3, D / 2 + 0.05));
  hoja.position.set(-1.65, 0, D / 2 + 0.3); hoja.add(k.bloque(3.3, 6, 0.25, k.mat("#ffffff", { mapa: k.texMadera([1, 2], "#5a3340") }), 1.65, 3, 0)); hoja.add(k.bloque(0.3, 0.3, 0.3, k.mat("#f2c94c", { metal: 0.7, rugoso: 0.3 }), 2.9, 2.9, 0.2)); g.add(hoja); hoja.visible = puerta;
  g.add(k.bloque(6.5, 0.4, 3.2, marco, 0, 7.1, D / 2 + 1.5)); g.add(k.bloque(6, 0.3, 3, k.mat("#ffffff", { mapa: k.texMadera([2, 1], "#6a5560") }), 0, 0.12, D / 2 + 1.5));
  for (const s of [-1, 1]) { const z = k.bloque(0.35, 7, 0.35, marco, s * 3, 3.5, D / 2 + 2.8); z.rotation.z = s * 0.03; g.add(z); }
  return { g, frente: D / 2, luz(v, col = "#ffae42") { vid.emissive.set(col); vid.emissiveIntensity = 1.5 * v; vid.color.set(v > 0.05 ? "#ffd98a" : "#120f22"); }, abrir(u) { hoja.rotation.y = -1.9 * u; }, hueco(v) { hueco.emissiveIntensity = v; } };
}
export function arbolSeco(E, x, z, semilla = 1) {
  const r = k.azar(semilla), m = k.mat("#2a2036", { rugoso: 1 }), g = new THREE.Group(); g.add(k.bloque(0.8, 7, 0.8, m, 0, 3.5, 0));
  for (let i = 0; i < 7; i++) { const b = new THREE.Group(); b.position.y = 3.6 + i * 0.55; b.rotation.set((r() - 0.5) * 0.8, r() * 6.28, 0.6 + r() * 0.6); b.add(k.bloque(0.3, 3.4, 0.3, m, 0, 1.7, 0)); const c = k.bloque(0.18, 1.8, 0.18, m, 0.5, 3.2, 0); c.rotation.z = -0.7; b.add(c); g.add(b); }
  g.position.set(x, 0, z); g.rotation.z = (r() - 0.5) * 0.15; E.pon(g); return g;
}
function piso(E, tam = 420) { E.pon(k.bloque(tam, 0.3, tam, k.mat("#ffffff", { mapa: k.texTierra([40, 40], "#4f4668"), rugoso: 1 }), 0, -0.2, -60)); }
// La calle: dos filas de casas torcidas. C.casas de cerca a lejos.
export function barrio(E, { n = 7, z0 = 8, paso = 14, semilla = 1 } = {}) {
  piso(E); E.pon(k.bloque(13, 0.3, 300, k.mat("#ffffff", { mapa: k.texAdoquin([5, 90], ["#6b6385", "#5c5475", "#7a7196", "#544c6b"]), rugoso: 0.9 }), 0, -0.1, -90));
  const casas = []; for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const c = casaTorcida({ semilla: semilla + i * 2 + (s > 0 ? 1 : 0) }); c.g.position.set(s * 16, 0, z0 - i * paso - (s > 0 ? 4 : 0)); c.g.rotation.y = -s * Math.PI / 2; E.pon(c.g); c.i = i; c.s = s; casas.push(c); }
  for (let i = 0; i < 6; i++) arbolSeco(E, (i % 2 ? 1 : -1) * 8.6, z0 - 7 - i * paso, i + 2);
  k.particulas(E, "polvo", { centro: [0, 6, -20], caja: [24, 14, 60], n: 120 }); E.sombraEn([0, 0, -10], 40);
  return { casas, luces(f) { casas.forEach((c, i) => c.luz(f(c.i, c.s, i))); } };
}
// Tres casas de frente; la del centro (x=0) tiene la puerta útil. El frente queda en z=0.
export function fachada(E, { semilla = 5, luz = 0 } = {}) {
  piso(E); const L = [-1, 0, 1].map((s) => { const c = casaTorcida({ semilla: semilla + s, color: s ? undefined : "#a583d8" }); c.g.position.set(s * 15, 0, -4.5); c.luz(s ? 0 : luz); E.pon(c.g); return c; });
  arbolSeco(E, 8, 4, 3); arbolSeco(E, -8.4, 3, 8); E.sombraEn([0, 0, 0], 24); return L[1];
}
export function farolMano(P, lado = 1) {
  const g = new THREE.Group(), n = k.mat("#1d1826", { metal: 0.5, rugoso: 0.4 }); g.add(k.bloque(0.7, 0.12, 0.7, n, 0, -0.5, 0)); g.add(k.bloque(0.7, 0.12, 0.7, n, 0, 0.5, 0)); g.add(k.bloque(0.42, 0.8, 0.42, k.mat("#ffe2a0", { emite: 2.4, colorEmite: "#ffb347" }), 0, 0, 0)); for (const x of [-1, 1]) for (const z of [-1, 1]) g.add(k.bloque(0.07, 1, 0.07, n, x * 0.3, 0, z * 0.3));
  const l = new THREE.PointLight("#ffb866", 34, 13, 2); l.position.z = 0.6; g.add(l); P.sostener(g, lado, [0, -2.4, 0.35]); return (v) => { l.intensity = 34 * v; };
}
export function campanario(E) {
  const g = new THREE.Group(), m = k.mat("#ffffff", { mapa: k.texPiedra([2, 6], "#6a6288") }), o = k.mat("#2a2036"); g.add(k.bloque(9, 26, 9, m, 0, 13, 0)); for (const x of [-1, 1]) for (const z of [-1, 1]) g.add(k.bloque(1.2, 9, 1.2, m, x * 3.9, 30, z * 3.9)); g.add(k.bloque(10.4, 0.8, 10.4, o, 0, 34.8, 0)); g.add(k.bloque(10, 0.8, 10, o, 0, 26, 0));
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 7.6, 12, 4), k.mat("#ffffff", { mapa: k.texTejas([6, 3], "#3a2f5a"), plano: true })); t.position.y = 41; t.rotation.y = Math.PI / 4; t.castShadow = true; g.add(t);
  const b = new THREE.Group(), or = k.mat("#e0a83a", { metal: 0.75, rugoso: 0.3, emite: 0.15, colorEmite: "#e0a83a" }); b.position.y = 34.2; b.add(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 2.6, 4.4, 24), or)); b.children[0].position.y = -3; b.add(k.cilindro(2.8, 2.9, 0.6, or, 0, -5.2, 0, 24)); b.add(k.esfera(0.7, k.mat("#3a2f2a"), 0, -5.7, 0)); g.add(b); E.pon(g);
  return (a) => { b.rotation.z = a; };
}
// La foto de la familia: madre, él, Luna… y alguien con la cara rayada.
export function fotoFamilia(E, [x, y, z], esc = 1) {
  const g = new THREE.Group(), or = k.mat("#b8893a", { metal: 0.5, rugoso: 0.4 }); g.add(k.bloque(8.2, 5.2, 0.3, or, 0, 0, 0)); g.add(k.bloque(7.4, 4.4, 0.36, k.mat("#bcd8e8", { emite: 0.05, colorEmite: "#bcd8e8" }), 0, 0, 0)); g.add(k.bloque(7.4, 0.8, 0.4, k.mat("#7fae6a"), 0, -1.8, 0)); g.position.set(x, y, z); E.pon(g);
  const G = [[ROPA.padreJ, -2.55, 0.68, "normal"], [ROPA.madre, -0.85, 0.64, "sonrisa"], [ROPA.prota, 0.95, 0.56, "feliz"], [ROPA.luna, 2.6, 0.46, "feliz"]].map(([R, px, e, cara]) => { const p = k.personaje(E, R === ROPA.padreJ ? { ...R, camisa: "#3f5f4a", mangas: "#3f5f4a", zapatos: "#2a2a2a" } : R); p.poner({ pos: [x + px, y - 1.95, z + 0.32], rumbo: 0, pose: k.POSE_QUIETA, cara }); p.objeto.scale.set(e * 0.86, e, e * 0.18); return p; });
  const ra = k.azar(5), n = k.mat("#0c0a12", { rugoso: 1 }), cy = y - 1.95 + 4.72 * 0.68; for (let i = 0; i < 9; i++) { const b = k.bloque(1.15 + ra() * 0.3, 0.12, 0.08, n, x - 2.55 + (ra() - 0.5) * 0.1, cy + (i - 4) * 0.1, z + 0.62); b.rotation.z = (ra() - 0.5) * 1.5; E.pon(b); }
  return { g, G, centros: { padre: [x - 2.55, cy, z], madre: [x - 0.85, y + 1.05, z], yo: [x + 0.95, y + 0.7, z], luna: [x + 2.6, y + 0.2, z] } };
}
// Salón de la casa de Luna. Puerta al fondo (x=-4), foto en la pared (x=5).
export function salonLuna(E, { foto = true, pared = true } = {}) {
  const Z = -9, m = k.mat("#ffffff", { mapa: k.texMadera([6, 1], "#6a5590"), rugoso: 0.95 }), o = k.mat("#2a2036"), W = 26; E.pon(k.bloque(W, 0.2, 24, k.mat("#ffffff", { mapa: k.texMadera([5, 5], "#8a6248") }), 0, -0.1, 0));
  const w = new THREE.Group(); E.pon(w); if (pared) { w.add(k.bloque(6.8, 13, 0.4, m, -9.4, 6.5, Z)); w.add(k.bloque(15.2, 13, 0.4, m, 5.4, 6.5, Z)); w.add(k.bloque(4.2, 6.6, 0.4, m, -4.1, 9.7, Z)); w.add(k.bloque(W, 0.7, 0.6, o, 0, 0.35, Z + 0.1)); }
  for (const s of [-1, 1]) E.pon(k.bloque(0.4, 13, 24, m, s * W / 2, 6.5, 0)); E.pon(k.bloque(W, 0.4, 24, o, 0, 13, 0)); for (const x of [-8, 0, 8]) E.pon(k.bloque(0.6, 0.7, 24, k.mat("#3a2c40"), x, 12.6, 0));
  const hoja = new THREE.Group(); hoja.position.set(-6, 0, Z); hoja.add(k.bloque(3.8, 6.3, 0.3, k.mat("#ffffff", { mapa: k.texMadera([1, 2], "#5a3340") }), 1.9, 3.15, 0)); hoja.add(k.bloque(0.3, 0.3, 0.6, k.mat("#f2c94c", { metal: 0.7 }), 3.4, 3, 0)); if (pared) E.pon(hoja);
  const rend = k.matPropio("#0a0712", { emite: 0, colorEmite: "#4cff9a" }); const re = k.bloque(3.6, 0.22, 0.36, rend, -4.1, 0.1, Z + 0.05), r2 = k.bloque(0.16, 6.3, 0.36, rend, -2.1, 3.15, Z + 0.05); if (pared) { E.pon(re); E.pon(r2); }
  E.pon(k.sofa({ pos: [8.4, 0, -4], rumbo: -Math.PI / 2, color: "#7a3f5a" })); E.pon(k.estante({ pos: [-11.6, 0, -3], rumbo: Math.PI / 2 }));
  const me = new THREE.Group(); me.add(k.bloque(3, 0.3, 2.4, k.mat("#ffffff", { mapa: k.texMadera([1, 1], "#6b4a34") }), 0, 2.2, 0)); for (const a of [-1, 1]) for (const b of [-1, 1]) me.add(k.bloque(0.25, 2.1, 0.25, "#4a3226", a * 1.2, 1.05, b * 0.9)); me.add(k.cilindro(0.18, 0.2, 0.9, k.mat("#f4ecd8"), 0, 2.8, 0, 10)); me.add(k.esfera(0.16, k.mat("#ffd27a", { emite: 3, colorEmite: "#ffb347" }), 0, 3.4, 0)); me.position.set(3.6, 0, -6.4); E.pon(me);
  const vela = k.luz(E, { pos: [3.6, 4.4, -5.2], color: "#ffb866", fuerza: 110, alcance: 24 }), lv = k.luz(E, { pos: [-4, 2.5, -6.5], color: "#4cff9a", fuerza: 0, alcance: 16 }); k.luz(E, { pos: [0, 8, 7], color: "#b7a8ff", fuerza: 90, alcance: 30 }); k.particulas(E, "polvo", { centro: [0, 5, -2], caja: [18, 9, 12], n: 90 }); E.sombraEn([0, 0, -3], 18);
  return { pared: w, foto: foto ? fotoFamilia(E, [6.4, 7, Z + 0.3]) : null, abrir(u) { hoja.rotation.y = -1.7 * u; }, verde(v) { rend.emissiveIntensity = 3 * v; lv.intensity = 130 * v; rend.color.set(v > 0.02 ? "#4cff9a" : "#0a0712"); }, tick(t) { vela.intensity = 110 * (0.86 + 0.14 * Math.sin(t * 17) * Math.sin(t * 7.3)); } };
}
// El Jugador 2 con capa y visor que se puede quitar. J.visor(u): 0 puesto … 1 fuera (en la mano).
export function jugador2(E) {
  const P = k.personaje(E, ROPA.padreJ), v = new THREE.Group(), m = k.matPropio("#4cff9a", { emite: 2, colorEmite: "#4cff9a" }), n = k.mat("#14161d"); v.add(k.bloque(1.44, 0.44, 0.2, m, 0, 0.84, 0.7)); v.add(k.bloque(1.5, 0.16, 1.3, n, 0, 0.84, 0)); P.cab.add(v);
  P.cab.add(k.bloque(0.46, 0.1, 0.08, k.mat("#5a3520"), 0, 0.6, 0.65)); P.tronco.add(k.bloque(0.5, 0.5, 0.1, m, 0, 1.2, 0.53));
  const c = new THREE.Group(); c.position.set(0, 1.95, -0.62); c.add(k.bloque(2.7, 3.7, 0.14, k.mat("#1a1430", { rugoso: 0.9 }), 0, -1.85, 0)); c.add(k.bloque(2.7, 0.14, 0.18, m, 0, -3.65, 0)); P.tronco.add(c); P.tronco.add(k.bloque(2.5, 0.4, 1.3, k.mat("#1a1430"), 0, 2.0, -0.05));
  return { P, visor(u) { v.position.set(0.5 * u, 1.5 * u, 0.7 * u); v.rotation.x = -0.8 * u; v.visible = u < 0.98; m.emissiveIntensity = 2 * (1 - 0.7 * u); }, brillo(b) { m.emissiveIntensity = b; m.color.set(b > 0.05 ? "#4cff9a" : "#10261a"); }, capa(t, f = 1) { c.rotation.x = 0.18 * f + 0.12 * f * Math.sin(t * 5); } };
}
// Tejados a dos aguas en fila (cumbrera a lo largo de x, altura Y). T.casas[i].position.y para hundirlos.
export const TEJ = { Y: 20, paso: 15, largo: 12 };
export function tejados(E, { n = 9, semilla = 3 } = {}) {
  piso(E); const r = k.azar(semilla), casas = []; for (let i = 0; i < n; i++) { const g = new THREE.Group(), c = k.elige(r, ["#a583d8", "#6fb0c0", "#d87a90", "#8fa6e8", "#c8a968"]), H = 15; g.add(k.bloque(11.4, H, 11, k.mat("#ffffff", { mapa: k.texMadera([1, 6], c) }), 0, H / 2, 0));
    const te = k.mat("#ffffff", { mapa: k.texTejas([4, 3], k.elige(r, ["#4a3f7a", "#6a3a55", "#3f557a"])) }), L = Math.hypot(6.6, 5); for (const s of [-1, 1]) { const q = k.bloque(TEJ.largo, 0.4, L, te, 0, H + 2.4, s * 3.2); q.rotation.x = s * Math.atan2(5, 6.6); g.add(q); } g.add(k.bloque(TEJ.largo, 0.4, 1.4, "#2a2036", 0, TEJ.Y - 0.2, 0));
    const vm = k.mat("#ffd98a", { emite: 1.3, colorEmite: "#ffae42" }), vo = k.mat("#120f22"); for (const s of [-1, 1]) for (const y of [5, 11]) { g.add(k.bloque(2.7, 3.1, 0.2, "#2a2036", s * 2.8, y, 5.55)); g.add(k.bloque(2.2, 2.6, 0.3, r() < 0.35 ? vm : vo, s * 2.8, y, 5.55)); } g.add(k.bloque(1.3, 4, 1.3, k.mat("#ffffff", { mapa: k.texLadrillo([1, 2], "#6a4550") }), 3.6, H + 3.6, -3.4)); g.position.x = i * TEJ.paso; g.rotation.z = (r() - 0.5) * 0.03; E.pon(g); casas.push(g); }
  for (let i = 0; i < 12; i++) { const c = casaTorcida({ semilla: 30 + i }); c.g.position.set(-20 + i * 14, -3, -34 - (i % 3) * 9); c.luz(i % 3 ? 0 : 1); E.pon(c.g); } return { casas };
}

// ───────────── Parte 10 (el final) ─────────────
ROPA.paciente = { ...ROPA.prota, camisa: "#bfe3ea", mangas: "#bfe3ea", pantalon: "#bfe3ea", zapatos: "#f2c9a0", detalle: null };
ROPA.pacienteL = { ...ROPA.luna, camisa: "#e3d3f7", mangas: "#e3d3f7", pantalon: "#e3d3f7", detalle: null };
ROPA.padreR = { ...ROPA.padreJ, camisa: "#3f7a5a", mangas: "#3f7a5a", pantalon: "#2f3540", zapatos: "#2a2a2a", detalle: "camisa" };
export function bigote(P) { P.cab.add(k.bloque(0.46, 0.1, 0.08, k.mat("#5a3520"), 0, 0.6, 0.65)); return P; }
export function venda(P) { P.cab.add(k.bloque(1.34, 0.26, 1.34, k.mat("#ffffff", { rugoso: 0.9 }), 0, 1.12, 0.02)); return P; }
// Noche roja: el juego se está rompiendo.
export function nocheF(o = {}) {
  const E = k.escena({ cielo: { ...k.CIELOS.interior, arriba: "#1a0f35", horizonte: "#d04a5a", abajo: "#3a1a3f", niebla: "#7a3358", colorSol: "#ffc0b0", cieloLuz: "#d8a0e0", sueloLuz: "#6a3a55", fuerzaSol: o.sol ?? 2.3, ambiente: o.ambiente ?? 2.1, exposicion: 1.15 }, niebla: [o.n0 ?? 55, o.n1 ?? 240], post: { bloom: 0.5, vineta: 0.42, saturacion: 1.15, calidez: 0.1 } });
  const l = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 20), new THREE.MeshBasicMaterial({ color: "#ffb090", fog: false })); l.position.set(...(o.luna ?? [24, 66, -190])); E.pon(l); return E;
}
// El último botón: negro, gigante, con aros rojos. sube(u), hunde(u), brillo(v). Radio 4.6; la cara de arriba a 3.1.
export function botonNegro(E, [x, y, z]) {
  const g = new THREE.Group(), r = k.matPropio("#ff2a2a", { emite: 1.6, colorEmite: "#ff2a2a" }), n = k.mat("#25222e", { metal: 0.35, rugoso: 0.3 }), b = new THREE.Group();
  g.add(k.cilindro(4.6, 5.3, 1.9, k.mat("#3a3548", { metal: 0.5, rugoso: 0.5 }), 0, 0.95, 0, 40)); const ar = new THREE.Mesh(new THREE.TorusGeometry(4.45, 0.16, 10, 60), r); ar.rotation.x = Math.PI / 2; ar.position.y = 1.95; g.add(ar);
  b.add(k.cilindro(3.9, 4.1, 1.5, n, 0, 2.35, 0, 40)); const a2 = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.14, 10, 50), r); a2.rotation.x = Math.PI / 2; a2.position.y = 3.12; b.add(a2); b.add(k.bloque(0.5, 0.1, 2.4, r, 0, 3.12, -0.9)); g.add(b);
  for (let i = 0; i < 8; i++) { const q = k.bloque(0.7, 1.5, 0.5, r, Math.sin(i * 0.785) * 5.02, 0.9, Math.cos(i * 0.785) * 5.02); q.rotation.y = i * 0.785; g.add(q); }
  g.position.set(x, y, z); E.pon(g); return { g, sube(u) { g.position.y = y - 7 * (1 - u); }, hunde(u) { b.position.y = -0.75 * u; }, brillo(v) { r.emissiveIntensity = v; } };
}
function pedazoCasa(w, h, d, c, luz) {
  const g = new THREE.Group(), o = k.mat("#2a2036"); g.add(k.bloque(w, h, d, k.mat("#ffffff", { mapa: k.texMadera([1, 5], c), rugoso: 0.9 }), 0, -h / 2, 0)); for (const s of [0, 1]) g.add(k.bloque(w + 0.7, 0.8, d + 0.7, o, 0, -s * h, 0));
  for (const s of [-1, 1]) { g.add(k.bloque(w * 0.3 + 0.6, h * 0.34 + 0.6, 0.3, o, s * w * 0.24, -h / 2, d / 2 + 0.05)); g.add(k.bloque(w * 0.3, h * 0.34, 0.4, luz, s * w * 0.24, -h / 2, d / 2 + 0.05)); } return g;
}
// Monstruo hecho de casas (alto ≈ 58 × esc). poner({ pos, paso, bd, bi, cab, boca, inclina }).
export function monstruo(E, esc = 1) {
  const g = new THREE.Group(), L = k.matPropio("#ffb45a", { emite: 1.5, colorEmite: "#ff5a2a" }), C = ["#a583d8", "#6fb0c0", "#d87a90", "#8fa6e8", "#c8a968"], tj = k.mat("#ffffff", { mapa: k.texTejas([4, 3], "#4a2a3f"), plano: true });
  const pier = [-1, 1].map((s) => { const p = new THREE.Group(), r = new THREE.Group(); p.position.set(s * 5.6, 22, 0); p.add(pedazoCasa(7, 11, 7, C[s > 0 ? 1 : 4], L)); r.position.y = -11; r.add(pedazoCasa(6.4, 9, 6.4, C[s > 0 ? 3 : 2], L)); r.add(k.bloque(9, 2.4, 11, k.mat("#3a3044"), 0, -9.8, 1.5)); p.add(r); g.add(p); return { p, r }; });
  const tr = new THREE.Group(); tr.position.y = 21; g.add(tr); const to = pedazoCasa(20, 18, 12, C[0], L); to.position.y = 18; tr.add(to);
  const bra = [-1, 1].map((s) => { const p = new THREE.Group(), a = new THREE.Group(); p.position.set(s * 13.4, 16.5, 0); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 5.6, 5, 4), tj); h.rotation.y = Math.PI / 4; h.position.y = 2; p.add(h); p.add(pedazoCasa(6, 11, 6, C[s > 0 ? 2 : 1], L)); a.position.y = -11; a.add(pedazoCasa(5.6, 9, 5.6, C[s > 0 ? 4 : 3], L)); a.add(k.bloque(8, 6.5, 8, k.mat("#ffffff", { mapa: k.texLadrillo([3, 2], "#8a5560") }), 0, -11.6, 0)); p.add(a); tr.add(p); return { p, a }; });
  const ca = casaTorcida({ semilla: 5, color: "#d87a90" }); ca.luz(1.5, "#ff3a1a"); ca.hueco(0); const cg = new THREE.Group(); cg.position.set(0, 18, 1.5); ca.g.scale.setScalar(1.12); cg.add(ca.g); tr.add(cg); g.scale.setScalar(esc); E.pon(g); const lf = new THREE.PointLight("#ffc8a0", 620, 90, 2); lf.position.set(6, 34, 26); g.add(lf);
  return { g, cabeza: () => { const v = new THREE.Vector3(0, 10, 5); g.updateWorldMatrix(true, true); cg.localToWorld(v); return [v.x, v.y, v.z]; },
    poner({ pos, rumbo = 0, paso = 0, bd = [0.2, 0.2], bi = [0.2, 0.2], cab = [0, 0, 0], boca = 0, inclina = 0, visible = true }) { g.visible = visible; if (pos) g.position.set(...pos); g.rotation.y = rumbo; const s = Math.sin(paso) * 0.5; pier.forEach((q, i) => { const a = i ? -s : s; q.p.rotation.x = -a; q.r.rotation.x = Math.max(0, a) * 1.1; }); tr.rotation.x = inclina; bra[0].p.rotation.set(-bi[0], 0, -bi[1]); bra[1].p.rotation.set(-bd[0], 0, bd[1]); bra[0].a.rotation.x = -0.35; bra[1].a.rotation.x = -0.35; cg.rotation.set(cab[1], cab[0], cab[2]); ca.abrir(boca); ca.hueco(0.9 * boca); } };
}
// Hospital luminoso con dos camas: la de él (x=0) y la de Luna (x=8.5). Cabeceras hacia -z.
export function hospital(E0) {
  const E = E0 ?? k.escena({ cielo: { ...k.CIELOS.dia, ambiente: 2.1, fuerzaSol: 2.1 }, niebla: [200, 900], post: { bloom: 0.3, vineta: 0.2, saturacion: 1.1, calidez: 0.55 } });
  const pa = k.mat("#d8ecf0", { rugoso: 0.95 }), bl = k.mat("#ffffff", { rugoso: 0.7 }), me = k.mat("#aeb8c2", { metal: 0.5, rugoso: 0.35 }); E.pon(k.bloque(34, 0.2, 30, k.mat("#ffffff", { mapa: k.texBaldosa([9, 8], "#eef3f4", "#dbe6e8"), rugoso: 0.5 }), 4, -0.1, 3)); E.pon(k.bloque(34, 14, 0.4, pa, 4, 7, -6.4)); E.pon(k.bloque(34, 0.9, 0.5, k.mat("#7fc0c8"), 4, 4.2, -6.3)); E.pon(k.bloque(0.4, 14, 30, pa, -13, 7, 3)); E.pon(k.bloque(0.4, 14, 30, pa, 21, 7, 3));
  const tc = k.bloque(34, 0.3, 30, k.mat("#f4fafb", { emite: 0.35, colorEmite: "#ffffff" }), 4, 14, 3); tc.castShadow = false; tc.traverse((o) => { o.castShadow = false; }); E.pon(tc);
  E.pon(k.bloque(7.6, 6, 0.5, bl, 4.2, 9, -6.3)); E.pon(k.bloque(7, 5.4, 0.6, k.mat("#cfeeff", { emite: 0.75, colorEmite: "#dff4ff" }), 4.2, 9, -6.3)); E.pon(k.bloque(0.2, 5.4, 0.7, bl, 4.2, 9, -6.3)); E.pon(k.bloque(7, 0.2, 0.7, bl, 4.2, 9, -6.3));
  const eco = [0, 8.5].map((x) => { const c = new THREE.Group(); c.add(k.bloque(4.6, 0.5, 8.4, me, 0, 1.0, -1)); c.add(k.bloque(4.4, 0.7, 8.2, bl, 0, 1.5, -1)); c.add(k.bloque(4.8, 3.4, 0.35, k.mat("#8fc7d0"), 0, 2.2, -5.3)); c.add(k.bloque(3, 0.5, 1.7, k.mat("#f4fbff"), 0, 2.0, -4)); for (const a of [-1, 1]) for (const b of [-4.6, 2.6]) c.add(k.bloque(0.3, 1, 0.3, me, a * 2, 0.4, b)); c.position.x = x; E.pon(c);
    const m = new THREE.Group(); m.add(k.bloque(0.2, 5, 0.2, me, 0, 2.5, 0)); m.add(k.bloque(2.4, 1.9, 0.5, k.mat("#2a3038"), 0, 5.6, 0)); const l = []; for (let i = 0; i < 16; i++) { const q = k.bloque(0.12, 0.1, 0.08, k.mat("#4cff9a", { emite: 1.8, colorEmite: "#4cff9a" }), -0.95 + i * 0.126, 5.6, 0.28); m.add(q); l.push(q); } m.position.set(x - 3.7, 0, -4.6); m.rotation.y = 0.25; E.pon(m);
    const s = new THREE.Group(); s.add(k.bloque(0.12, 7, 0.12, me, 0, 3.5, 0)); s.add(k.bloque(0.7, 1.2, 0.3, k.mat("#d9f2fa", { emite: 0.15 }), 0.3, 6.4, 0)); s.position.set(x + 3, 0, -4.8); E.pon(s); return l; });
  const mant = [["#9fd0e8", 0], ["#cdb4f0", 8.5]].map(([c, x]) => { const q = new THREE.Group(); q.add(k.bloque(4.5, 1.35, 5, k.mat(c, { rugoso: 1 }), 0, 0, 0, 0.3)); q.add(k.bloque(4.6, 1.4, 0.7, bl, 0, 0.02, -2.4, 0.3)); q.position.set(x, 2.25, 0.9); E.pon(q); return q; }); E.sombraEn([4, 0, 0], 20);
  return { E, mantas: mant, tick(t) { eco.forEach((l, j) => l.forEach((q, i) => { const f = ((t * 1.1 + j * 0.4) % 1) * 16 - i, a = Math.abs(f) < 1.6 ? 1 : 0; q.position.y = 5.6 + (a ? 0.6 * Math.cos(f * 2.2) : 0); })); },
    acuesta(P, x, q = {}) { P.poner({ pos: [x, 1.6, 1.4], rumbo: 0, tumbado: 1, pose: k.POSE_QUIETA, ...q }); }, sienta(P, x, q = {}) { P.poner({ pos: [x, 0.35, -2.6], rumbo: 0, ...q, pose: { ...k.POSE_QUIETA, pi: [1.57, 0], pd: [1.57, 0], ...(q.pose || {}) } }); } };
}

// ───────────── «Todos andan de cabeza» ─────────────
const PI = Math.PI;
ROPA.nino = { ...k.ROPAS.protagonista, accesorio: "mochila" };
ROPA.abuelo = { ...ROPA.viejo, camisa: "#c9632f", mangas: "#c9632f", pantalon: "#5a4a3a", zapatos: "#8a4a22", detalle: null };
// Personaje girado: ang PI = de cabeza (apoyado en las manos), 0 = de pie. pos = punto del suelo.
export function gira(P, { pos = [0, 0, 0], rumbo = 0, ang = PI, eje = "z", esc = 1, alto = 5.7, ...q } = {}) {
  P.poner({ ...q, rumbo }); const r = P.objeto; r.scale.setScalar(esc);
  r.quaternion.setFromEuler(new THREE.Euler(eje === "x" ? ang : 0, rumbo, eje === "x" ? 0 : ang, "YXZ"));
  const c = new THREE.Vector3(0, alto / 2 * esc, 0).applyQuaternion(r.quaternion); r.position.set(pos[0] - c.x, pos[1] + alto / 2 * esc - c.y, pos[2] - c.z); return P;
}
// Camina de manos. fase = paso.
export const poseManos = (fase = 0, brio = 1) => { const s = Math.sin(fase) * brio; return { ...k.POSE_QUIETA, bi: [PI + 0.42 * s, 0.1], bd: [PI - 0.42 * s, 0.1], pi: [0.25 + 0.4 * Math.sin(fase + 0.6) * brio, 0.12], pd: [-0.1 - 0.4 * Math.sin(fase + 0.6) * brio, 0.12], cab: [0, -0.12, 0], salto: -0.12 * Math.abs(Math.cos(fase)) * brio }; };
const GENTE = [["#e8574a", "#3c4a6b", "largo", "#3a2418"], ["#3fae7a", "#5a4030", "corto", "#1c1c1c"], ["#f2b63c", "#2f3f6a", "corto", "#8a4a22"], ["#9a6be0", "#2b2f3a", "largo", "#c98a3c"], ["#ee7fb0", "#4a5a7a", "largo", "#241a16"], ["#38b6d8", "#3a3a44", "corto", "#6b4226"]];
export function vecino(E, i, o = {}) { const [c, p, e, h] = GENTE[i % 6]; return k.personaje(E, { ...(e === "largo" ? ROPA.madre : k.ROPAS.protagonista), camisa: c, mangas: c, pantalon: p, piel: ["#f2c9a0", "#c98a5e", "#8a5a3c"][i % 3], pelo: { ...(e === "largo" ? ROPA.madre.pelo : k.ROPAS.protagonista.pelo), color: h }, detalle: null }, o); }
export function alReves(o) { const g = new THREE.Group(), b = new THREE.Box3().setFromObject(o); o.rotation.z = PI; o.position.y = b.max.y; g.add(o); return g; }
// Calle del pueblo. reves: casas apoyadas en el tejado. Devuelve el grupo (sin suelo).
export function calleP({ reves = true, n = 6, z0 = 8, x = 11.6, semilla = 2 } = {}) {
  const g = new THREE.Group(); const pon = (o, px, pz, ry = 0) => { const q = reves ? alReves(o) : new THREE.Group().add(o); q.position.set(px, 0, pz); q.rotation.y = ry; g.add(q); return q; };
  const col = ["#f6d6c2", "#cfe3d4", "#f2d98a", "#d6e4f2", "#e9c4c4", "#c9dfb0"];
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const z = z0 - i * 11.5; pon(k.casa({ semilla: i * 2 + (s > 0 ? 1 : 0) + semilla, pisos: 1 + ((i + (s > 0 ? 1 : 0)) % 2), color: col[(i * 2 + (s > 0 ? 3 : 0)) % 6] }), s * x, z, -s * PI / 2); if (i % 2 === (s > 0 ? 0 : 1)) { const a = pon(k.arbol({ semilla: i + 5, alto: 7, tipo: "redondo" }), s * (x + 1.5), z - 5.8); a.scale.setScalar(0.55); } else pon(k.farol({ alto: 6.5 }), s * (x - 4.4), z - 5.8); }
  return g;
}
export function sueloP(E) { E.pon(k.suelo({ mapa: k.texCesped([40, 40]), tam: 400 })); E.pon(k.calle({ largo: 200, ancho: 11, pos: [0, 0, -50] })); }
export function dia(o = {}) { return escenaDia({ niebla: [90, 420], ...o }); }
// Cielo violeta: algo no va bien.
export const RARO = { ...k.CIELOS.dia, arriba: "#33307e", horizonte: "#e79ab8", abajo: "#5fa8e6", niebla: "#a88fd0", colorSol: "#ffd9c8", cieloLuz: "#d9ccff", sueloLuz: "#a08ac0", fuerzaSol: 2.0, ambiente: 1.7, nubes: 0.6 };
export function raro(o = {}) { return k.escena({ cielo: RARO, niebla: [70, 330], post: { bloom: 0.4, vineta: 0.36, saturacion: 1.12, calidez: 0.15 }, ...o }); }
export function pueblo2(E, o = {}) { sueloP(E); const g = calleP(o); E.pon(g); return g; }
// Cristal en y = 0 con el otro pueblo colgado debajo. arriba: qué pueblo va encima ("reves" o "derecho").
export function cristal(E, { arriba = "reves", asfalto = false, n = 5, z0 = 8 } = {}) {
  const A = calleP({ reves: arriba === "reves", n, z0 }), B0 = calleP({ reves: arriba !== "reves", n, z0, semilla: 2 }), B = new THREE.Group(); B.add(B0); B0.rotation.z = PI; B.position.y = -0.12; E.pon(A); E.pon(B);
  const m = new THREE.MeshBasicMaterial({ color: "#8fdcff", transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false }), s = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), m); s.rotation.x = -PI / 2; E.pon(s);
  const l = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.3 }), L = new THREE.Group(); for (let i = -4; i <= 4; i++) { const a = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 200), l); a.position.set(i * 5.5, 0, -50); L.add(a); } for (let i = -14; i < 5; i++) { const a = new THREE.Mesh(new THREE.BoxGeometry(60, 0.03, 0.06), l); a.position.set(0, 0, i * 5.5 + 2.7); L.add(a); } E.pon(L);
  const d = new THREE.DirectionalLight("#fff0dc", 1.3); d.position.set(20, -50, 30); E.pon(d); const d2 = new THREE.DirectionalLight("#ffffff", 0.6); d2.position.set(0, 0, 50); E.pon(d2);
  let tapa = null; if (asfalto) { tapa = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.MeshStandardMaterial({ color: "#4a4d58", roughness: 0.95, transparent: true })); tapa.rotation.x = -PI / 2; tapa.position.y = 0.05; tapa.receiveShadow = true; E.pon(tapa); }
  return { A, B, s, L, tapa: (o) => { if (tapa) { tapa.material.opacity = o; tapa.visible = o > 0.01; } }, ve(v) { s.visible = v; L.visible = v; } };
}
// Grietas que crecen desde un punto del cristal.
export function grietas(E, [x, y, z], { n = 11, largo = 12, semilla = 5, color = "#d5f0fa" } = {}) {
  const r = k.azar(semilla), m = new THREE.MeshBasicMaterial({ color }), S = [];
  const rama = (px, pz, a, L, t0) => { const pasos = Math.max(2, Math.round(L / 1.6)); for (let i = 0; i < pasos; i++) { const d = 1 + r() * 1.2, b = a + (r() - 0.5) * 0.9, q = new THREE.Mesh(new THREE.BoxGeometry(0.13 * (1 - i / pasos) + 0.04, 0.05, d), m); q.position.set(px + Math.sin(b) * d / 2, y, pz + Math.cos(b) * d / 2); q.rotation.y = b; E.pon(q); S.push([q, t0 + i / pasos * (1 - t0)]); px += Math.sin(b) * d; pz += Math.cos(b) * d; if (r() < 0.28 && L > 5) rama(px, pz, b + (r() < 0.5 ? -0.8 : 0.8), L * 0.4, t0 + i / pasos * (1 - t0)); } };
  for (let i = 0; i < n; i++) rama(x, z, i / n * PI * 2 + r() * 0.4, largo * (0.6 + r() * 0.6), 0); return (u) => { for (const [q, t] of S) q.visible = u > t + 0.001; };
}
// Placas de cristal que estallan.
export function esquirlas(E, en, { centro = [0, 0, 0], n = 150, radio = 13, sentido = 1, semilla = 7 } = {}) {
  const r = k.azar(semilla), g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0.7, 0.6, 0, -0.5, -0.6, 0, -0.35], 3)); g.computeVertexNormals();
  const M = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: "#c9f1ff", emissive: "#6fc8f0", emissiveIntensity: 0.45, transparent: true, opacity: 0.78, side: THREE.DoubleSide, roughness: 0.05 }), n), d = new THREE.Object3D(); M.frustumCulled = false; E.pon(M);
  const P = Array.from({ length: n }, () => { const a = r() * PI * 2, R = Math.sqrt(r()) * radio; return { x: Math.sin(a) * R, z: Math.cos(a) * R, a, s: 0.5 + r() * 1.5, v: 3 + r() * 9, w: (r() - 0.5) * 9 }; });
  return (t) => { const u = t - en; M.visible = u >= 0; P.forEach((p, i) => { d.position.set(centro[0] + p.x + Math.sin(p.a) * p.v * 0.5 * u, centro[1] + sentido * (p.v * u - 3.5 * u * u), centro[2] + p.z + Math.cos(p.a) * p.v * 0.5 * u); d.rotation.set(p.w * u, p.a + p.w * u * 0.6, p.w * u * 0.4); d.scale.setScalar(p.s); d.updateMatrix(); M.setMatrixAt(i, d.matrix); }); M.instanceMatrix.needsUpdate = true; };
}
// Letrero de la regla: pies tachados.
export function letreroRegla(E, pos, rumbo = 0) {
  const g = new THREE.Group(), w = k.mat("#ffffff", { rugoso: 0.6 }), r = k.mat("#e8322a", { emite: 0.25, colorEmite: "#e8322a" }), n = k.mat("#23262d"); g.add(k.bloque(7.4, 8.6, 0.3, r, 0, 7.2, 0, 0.3)); g.add(k.bloque(6.8, 8, 0.3, w, 0, 7.2, 0.08, 0.3));
  for (const s of [-1, 1]) { g.add(k.bloque(0.85, 1.7, 0.12, n, s * 0.8, 8.5, 0.3, 0.3)); g.add(k.bloque(0.7, 0.6, 0.12, n, s * 0.8, 7.2, 0.3, 0.2)); g.add(k.cilindro(0.15, 0.15, 4, k.mat("#3a3d44"), s * 2.5, 1.6, -0.1, 8)); }
  const a = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.26, 10, 48), r); a.position.set(0, 8, 0.38); g.add(a); const b = k.bloque(4.5, 0.45, 0.14, r, 0, 8, 0.42); b.rotation.z = -PI / 4; g.add(b);
  g.add(k.letrero({ texto: "PROHIBIDO PISAR", ancho: 6.2, alto: 1.3, fondo: "#e8322a", pos: [0, 3.75, 0.25] })); g.position.set(...pos); g.rotation.y = rumbo; E.pon(g); return g;
}
export function zapatos(E, pos, rumbo = 0) { const g = new THREE.Group(), c = k.mat("#8a4a22", { rugoso: 0.5 }), n = k.mat("#2a1a10"); for (const s of [-1, 1]) { const q = new THREE.Group(); q.add(k.bloque(0.95, 0.2, 1.7, n, 0, 0.1, 0.15)); q.add(k.bloque(0.9, 0.5, 1.6, c, 0, 0.42, 0.15, 0.15)); q.add(k.bloque(0.9, 0.7, 0.8, c, 0, 0.85, -0.25, 0.12)); q.add(k.bloque(0.6, 0.05, 0.5, n, 0, 1.2, -0.25)); q.add(k.bloque(0.5, 0.08, 0.12, k.mat("#f4e6c8"), 0, 0.72, 0.35)); q.position.x = s * 0.65; q.rotation.y = s * 0.14; g.add(q); } g.position.set(...pos); g.rotation.y = rumbo; E.pon(g); return g; }
