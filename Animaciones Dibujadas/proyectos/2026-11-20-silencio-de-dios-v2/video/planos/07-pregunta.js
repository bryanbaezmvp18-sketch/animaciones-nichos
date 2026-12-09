import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto, medidas } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «Y entonces te preguntas: Dios, ¿acaso te olvidaste de mí?» Corte a su cara; en «Dios» levanta la vista al techo;
// en «olvidaste», golpe de zoom. La cámara se abre despacio hasta ver la vela gastada.
const f3 = v.frase(3), T0 = f3.inicio, Tdios = f3.t("dios"), Tolv = f3.t("olvidaste"), Tmi = f3.t("mi");
export const desde = (vv) => vv.frase(3).inicio;
const S = medidas(k.postura("arrodillada"));
const cam = (t) => { const u = su(tr(t, T0, Tmi)); return { x: mz(S.cabeza[0] + 60, 590, u), y: mz(S.cabeza[1] + 40, 1060, u), z: mz(2.8, 2.0, u) }; };
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tolv, 0.07));
  escenaCuarto(g, t, c, { P: k.postura("arrodillada", "orando arriba", su(tr(t, Tdios - 0.4, Tdios + 0.3))), triste: 1, reloj: 6, largo: 0.28 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
