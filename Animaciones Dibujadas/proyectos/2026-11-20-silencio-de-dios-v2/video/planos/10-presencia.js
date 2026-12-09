import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto, medidas } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «…de Dios no significa su ausencia.» Destello en «Dios»: nace una luz cálida detrás de ella, bajan rayos de luz;
// «ausencia»: la cámara se aleja y está arrodillada en la palma de una mano enorme de luz.
const f5 = v.frase(5), Tdios = f5.t("dios"), Taus = f5.t("ausencia"), Tfin = v.frase(6).inicio;
export const desde = (vv) => vv.frase(5).t("dios") - 0.04;
export const entrada = "destello";
const cam = (t) => { const u = su(tr(t, Tdios + 0.2, Taus + 0.25)); return { x: 520, y: mz(1080, 850, u), z: mz(1.45, 0.7, u) * (1 + 0.03 * tr(t, Taus, Tfin)) }; };
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = cam(t), luz = su(tr(t, Tdios - 0.1, Tdios + 0.6)), revela = su(tr(t, Tdios + 0.2, Taus + 0.25));
  escenaCuarto(g, t, c, { P: k.postura("orando arriba"), reloj: 6, largo: 0.28, llama: 0, oscuro: 0.86, luzMano: luz, revela });
  k.rayosLuz(g, t, 560, -200, 0, 900, 1900, 0.9 * luz);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, velo: revela });
}
