// «Sin entender lo que sucedía, escapé hasta las afueras de la ciudad.» El protagonista corre por la avenida roja hacia
// la cámara, con la caja bajo el brazo; detrás corren los guardias; la cámara retrocede con él.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(15).inicio;
export const entrada = "barrido";
const F = m.f(15), T0 = F.inicio, Tfin = m.f(16).inicio;
const C = m.ciudad({ semilla: 3, radio: 6, noche: 1, faros: true });
const vel = 9, z0 = -60;
export const pasos = Array.from({ length: 18 }, (_, i) => T0 + i * (Math.PI / 11));
export function dibuja(g, t) {
  const l = C.cajas.slice();
  const u = t - T0, z = z0 + vel * u;
  m.prota(l, { pos: [0, 0, z], cara: "miedo", pose: k.poseCorre(u * 11, 1), parpadeo: 0 });
  [[-4, -9], [3.5, -12], [-1, -16], [5, -19]].forEach(([x, dz], i) => m.guardia(l, { pos: [x, 0, z + dz], cara: "enojado", pose: k.poseCorre(u * 11 + i, 1) }));
  [[-11, -20, 0.9], [11, -5, -0.9], [-11, 6, 1.2]].forEach(([x, dz, r], i) => k.muneco(l, { pos: [x, 0, z0 + 25 + dz], rumbo: r, ropa: [k.ROPAS.comun, k.ROPAS.comun2, k.ROPAS.rica][i], cara: "sorpresa" }));
  for (const P of C.faroles) k.caja(l, { pos: P, tam: [2, 2, 2], color: "#ff2020", emite: 1, sombra: false });
  const c = k.mira([1.5 + 0.4 * Math.sin(u * 3), 6.5, z + 9.5], [0, 3.5, z - 6]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.alarma, suelo: { y: 0, color: "#3a3f4a", rejilla: 6 }, niebla: [80, 600], luces: [{ pos: [0, 12, z - 4], color: [255, 60, 50], radio: 30, fuerza: 0.6 * (0.6 + 0.4 * Math.sin(t * 9)) }] });
  C.faroles.forEach((P, i) => { const fase = Math.sin(t * 9 + i); m.brilloEn(g, c, P, 22 + 10 * fase, "255,40,30", 0.55 + 0.45 * fase); });
  m.acabado(g, t, { bloom: 0.4, vineta: 0.7 });
}
export const desenfoque = () => 0.35;
