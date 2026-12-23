// «Regresamos a la sala de control.» Las puertas de la cabina se abren de golpe y entran corriendo él y el alcalde,
// hacia el botón. La cámara está dentro, junto al botón.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(8).inicio;
export const entrada = "barrido";
const T0 = m.f(8).inicio, Tfin = m.f(9).inicio;
export const puerta = T0;
export function dibuja(g, t) {
  const ab = k.suave(k.tramo(t, T0 - 0.1, T0 + 0.35));
  const l = m.cabina(t, { puerta: ab });
  m.boton(l, { pos: [0, 0, 0] });
  const u = t - T0;
  m.prota(l, { pos: [-1.2, 0, 15 - 9 * u], rumbo: Math.PI, cara: "decidido", pose: k.poseCorre(u * 11) });
  m.alcalde(l, { pos: [2.4, 0, 17 - 8 * u], rumbo: Math.PI, cara: "preocupada", pose: k.poseCorre(u * 10 + 1) });
  const c = k.mira([9, 9, -5], [0, 4, 10]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [80, 300], luces: [...m.LUCES_CABINA, { pos: [0, 6, 13], color: [255, 140, 90], radio: 14, fuerza: 1.1 * ab }] });
  const p = k.punto3d(c, [0, 6, 15.9]); if (p) k.brillo(g, p.x, p.y, 1100 * ab, "255,150,90", 0.4 * ab);
  m.acabado(g, t, { bloom: 0.45, vineta: 0.7 });
}
