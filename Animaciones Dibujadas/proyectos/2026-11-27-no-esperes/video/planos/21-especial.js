import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…y dile a esa persona especial cuánto la amas.» Barrido: le dice a su esposo cuánto lo ama; él sonríe y suben corazones.
export const desde = (vv) => vv.frase(10).t("y");
export const entrada = "barrido";
const T0 = f(10).t("y"), Tcua = f(10).t("cuanto"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1150, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => {
    p.quien(g, t, p.ESPOSO, 720, 1900, 1.35, { cara: k.expresion("sonrie", "feliz", su(tr(t, Tcua, Tfin))), pose: "manos al pecho", giro: -0.45, semilla: 18 });
    p.quien(g, t, p.ELLA, 330, 1900, 1.35, { cara: "feliz", habla: su(tr(t, T0 + 0.2, Tcua + 0.6)) * 0.8, pose: "manos al pecho", giro: 0.45, semilla: 2 });
    p.corazonesSuben(g, t, 540, 1100, tr(t, Tcua - 0.3, Tfin + 0.3));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
