// «Nuestras vidas, profesiones y decisiones habían sido programadas desde nuestro nacimiento.» Encima de una ciudad en
// miniatura, gente diminuta anda por sus calles; en «programadas» se encienden hilos de luz que bajan del techo hasta
// cada uno, como marionetas.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(19).inicio;
export const entrada = "barrido";
const F = m.f(19), T0 = F.inicio, Tp = F.t("programadas"), Tfin = m.f(20).inicio;
const L = [];
k.caja(L, { pos: [0, -0.5, 0], tam: [60, 1, 60], color: "#1b2433" });
L.push(...m.ciudad({ semilla: 11, radio: 3, esc: 0.25, centro: [0, 0, 0], hospital: false, rascacielos: false, noche: 1 }).cajas);
const r = k.azar(3), gente = Array.from({ length: 26 }, (_, i) => ({ x: (r() - 0.5) * 5, z: -24 + r() * 40, v: 0.8 + r() * 0.8, ropa: [k.ROPAS.medico, k.ROPAS.empresario, k.ROPAS.obrero, k.ROPAS.comun, k.ROPAS.comun2, k.ROPAS.pobre][i % 6], d: r() < 0.5 ? 1 : -1 }));
const cam = k.ruta([[T0, { pos: [5, 15, 16], mira: [0, 0, -2] }], [Tfin, { pos: [3, 10, 10], mira: [0, 1, -3] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  const pos = gente.map((p) => [p.x, 0, ((p.z + p.d * p.v * t + 30) % 24 + 24) % 24 - 16]);
  gente.forEach((p, i) => k.muneco(l, { pos: pos[i], rumbo: p.d > 0 ? 0 : Math.PI, esc: 0.5, ropa: p.ropa, cara: "normal", pose: k.poseAnda(t * 8 + i) }));
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: false, niebla: [60, 300] });
  const u = k.tramo(t, Tp - 0.2, Tp + 0.4);
  if (u > 0) {
    g.save(); g.globalCompositeOperation = "lighter"; g.lineWidth = 3;
    pos.forEach((P) => { const a = k.punto3d(c, [P[0], 2.8, P[2]]), b = k.punto3d(c, [P[0], 40, P[2]]); if (!a || !b) return; g.strokeStyle = `rgba(90,200,255,${0.8 * u})`; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x + (a.x - b.x) * (1 - u), b.y + (a.y - b.y) * (1 - u)); g.stroke(); k.brillo(g, a.x, a.y, 50, "120,220,255", u); });
    g.restore();
  }
  m.acabado(g, t, { bloom: 0.5, vineta: 0.7 });
}
