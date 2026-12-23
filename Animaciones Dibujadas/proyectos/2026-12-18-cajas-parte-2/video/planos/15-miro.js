// «El alcalde me miró y dijo: Acabas de liberarnos…» El alcalde en la calle, de noche, con la muralla rota y la
// criatura gigante detrás entre las nubes; la luz roja de sus ojos le da en la cara. En «miró» se gira hacia nosotros.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(9).inicio;
export const entrada = "zoom";
const T0 = m.f(9).inicio, Tm = m.f(9).t("miro"), Tfin = m.f(10).t("pero");
const C = m.ciudad({ semilla: 3, radio: 5, noche: 1 });
const NUB = []; m.nubesBloque(NUB, { centro: [0, 190, -330], n: 22, ancho: 320, color: "#3a3f52" });
const CIELO = { ...k.CIELOS.noche, arriba: "#0a0612", horizonte: "#3a1424", niebla: "#2a1420" };
export function dibuja(g, t) {
  const l = C.cajas.concat(NUB);
  m.criatura(l, { pos: [20, 200, -380], esc: 9, t, boca: 0.2 });
  [[-5, -8], [4, -10], [-2, -16], [7, -18]].forEach(([x, z], i) => k.muneco(l, { pos: [x, 0, z], rumbo: Math.PI, ropa: [k.ROPAS.comun, k.ROPAS.rica, k.ROPAS.pobre, k.ROPAS.rico][i], cara: "susto", pose: { ...k.POSE_QUIETA, cab: [0, -0.5] } }));
  const gira = k.suave(k.tramo(t, Tm - 0.2, Tm + 0.25));
  m.alcalde(l, { pos: [0, 0, 0], cara: "preocupada", parpadeo: m.parpadeo(t, 5), pose: { ...k.POSE_QUIETA, cab: [0.7 * (1 - gira), -0.05] } });
  const c = k.mira([0.6, 5.0, 6.4 - 0.8 * k.tramo(t, T0, Tfin)], [0, 5.6, 0]);
  k.pinta3d(g, c, l, { cielo: CIELO, suelo: { y: 0, color: "#3d4450", rejilla: 4 }, niebla: [40, 700], luces: [{ pos: [4, 8, -3], color: [255, 50, 40], radio: 10, fuerza: 0.9 }], t });
  for (const s of [-1, 1]) m.brilloEn(g, c, [20 + s * 2.4 * 9, 209, -339], 50, "255,40,20", 1);
  m.acabado(g, t, { bloom: 0.45, vineta: 0.75 });
}
