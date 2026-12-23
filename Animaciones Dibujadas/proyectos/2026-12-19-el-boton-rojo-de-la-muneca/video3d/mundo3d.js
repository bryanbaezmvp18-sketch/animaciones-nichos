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
