// «Introduje la llave y, cuando la puerta se abrió,» La llave dorada entra en la cerradura, gira, y las dos hojas de
// metal se abren hacia dentro: sale una luz azul.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(17).inicio;
export const entrada = "zoom";
const F = m.f(17), T0 = F.inicio, Tl = F.t("llave"), Ta = F.t("abrio"), Tfin = F.t("descubri");
export const clic = Tl + 0.45, abre = Ta - 0.15;
export function dibuja(g, t) {
  const ab = k.suave(k.tramo(t, Ta - 0.15, Tfin + 0.6));
  const l = m.muralla({ abierta: ab });
  const entra = k.suave(k.tramo(t, T0, Tl + 0.3)), gira = k.suave(k.tramo(t, Tl + 0.3, Tl + 0.6));
  if (ab < 0.05) m.llave(l, { pos: [-0.8, 12.2, 4.8 + 2.2 * (1 - entra)], M: k.mulM(k.rotX(-Math.PI / 2), k.rotY(gira * Math.PI / 2)), tam: 1.1 });
  const lejos = k.suave(k.tramo(t, Ta - 0.3, Tfin));
  const c = k.mira([1.2 + 6 * lejos, 12.6 + 2 * lejos, 9 + 22 * lejos], [-0.6 * (1 - lejos), 12 + 1 * lejos, 0]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.noche, suelo: { y: 0, color: "#4a4436" }, niebla: [150, 900], luces: [{ pos: [0, 13, 6], color: [120, 200, 255], radio: 20, fuerza: 1.5 * ab }] });
  const p = k.punto3d(c, [0, 13, 0]);
  if (p) { k.brillo(g, p.x, p.y, 1400 * ab + 10, "150,220,255", 0.8 * ab); k.rayosLuz(g, t, p.x, p.y, Math.PI / 2, 700, 1400, 0.5 * ab, "160,220,255"); }
  m.acabado(g, t, { bloom: 0.45, vineta: 0.7 });
}
