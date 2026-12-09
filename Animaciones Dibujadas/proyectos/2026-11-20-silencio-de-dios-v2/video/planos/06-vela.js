import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto, medidas } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «…pero todo sigue igual.» Barrido a la vela: se consume deprisa y se para en «igual» (golpe de zoom).
const f2 = v.frase(2), Tpero = f2.t("pero"), Tigual = f2.t("igual"), Tfin = v.frase(3).inicio;
export const desde = "pero";
export const entrada = "barrido";
const cam = (t) => ({ x: m.VELA[0] - 40, y: mz(1060, 1110, su(tr(t, Tpero, Tigual))), z: mz(2.9, 3.2, su(tr(t, Tpero, Tfin))) });
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tigual, 0.06));
  escenaCuarto(g, t, c, { reloj: 6, largo: 1 - 0.72 * su(tr(t, Tpero, Tigual)) });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
