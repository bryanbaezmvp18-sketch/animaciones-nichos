import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «No necesitas tener todas las respuestas hoy.» Barrido: decenas de signos de pregunta giran a su alrededor; en «hoy»
// caen y desaparecen, y ella respira en paz.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Thoy = f(6).t("hoy"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  oscuro(g, "#2a2030", "#0a0810");
  const paz = su(tr(t, Thoy - 0.1, Thoy + 0.5));
  k.luzCalida(g, 540, 1000, 900, 0.3 + 0.5 * paz);
  const s = p.ella(g, t, 540, 1080, 1.6, { cara: k.expresion("preocupada", "paz", paz), pose: k.poseFrente("abajo", "manos al pecho", paz), semilla: 6 });
  p.preguntas(g, t, s.cabeza[0], s.cabeza[1] + 80, su(tr(t, T0, T0 + 0.4)), tr(t, Thoy - 0.1, Tfin));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
