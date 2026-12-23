// «Pero la noche de mi cumpleaños, escuché tres golpes que provenían de su interior.» El cuarto de noche, con la luna
// en la ventana: el protagonista duerme y en la mesita la caja negra salta con cada golpe; la cámara se acerca a ella
// y él abre los ojos de golpe.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(8).inicio;
export const entrada = "barrido-abajo";
const F8 = m.f(8), T0 = F8.inicio, Tg = F8.t("golpes"), Tfin = m.f(9).inicio;
export const golpes = [Tg - 0.05, Tg + 0.27, Tg + 0.59];
const L = m.cuarto({ noche: true });
const cam = k.ruta([[T0, { pos: [8, 9, 10], mira: [-2, 2.5, -3] }], [Tg - 0.2, { pos: [6.5, 6, 3], mira: [2, 3.2, -6] }], [Tfin, { pos: [5.6, 4.9, 0.2], mira: [3.2, 3.6, -6.5] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  const despierta = t > golpes[2] + 0.15;
  m.prota(l, { pos: [m.CAMA[0], 3.25, m.CAMA[2] + 2.4], tumbado: 1, cara: despierta ? "susto" : "dormido", pose: { ...k.POSE_QUIETA, cab: [despierta ? 0.6 : 0, 0] } });
  k.caja(l, { pos: [m.CAMA[0], 3.3, m.CAMA[2] + 0.4], tam: [6.4, 0.6, 4.6], color: "#3b6fd6" });  // la cobija
  let salto = 0, giro = 0;
  for (const tg of golpes) { const u = t - tg; if (u >= 0 && u < 0.22) { salto = Math.max(salto, Math.sin((u / 0.22) * Math.PI) * 0.55); giro = 0.12 * Math.sin(u * 60); } }
  k.cajaDestino(l, { pos: [m.MESITA[0], 3.2 + salto, m.MESITA[2]], lado: 1.6, material: "negra", rumbo: 0.3 + giro });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.noche, suelo: { y: 0, color: "#6a5a4a", rejilla: 2 }, niebla: [60, 200], luces: [{ pos: [-1, 10, -7], color: [120, 150, 255], radio: 16, fuerza: 0.5 }] });
  for (const tg of golpes) { const p = k.punto3d(c, [m.MESITA[0], 4, m.MESITA[2]]); if (p && t > tg && t < tg + 0.4) { k.brillo(g, p.x, p.y, 500, "150,90,255", 0.5 * (1 - (t - tg) / 0.4)); } }
  m.acabado(g, t, { vineta: 0.75, color: "rgba(40,60,140,0.25)" });
}
export const desenfoque = (t) => Math.max(...golpes.map((x) => k.pulso(t, x + 0.05, 0.06))) * 0.6;
