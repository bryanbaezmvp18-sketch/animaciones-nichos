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
// «Dios nos recuerda que el amor no solo debe sentirse,» Zoom al primer plano: con las manos en el pecho, su corazón brilla.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "zoom";
const T0 = f(9).inicio, Tamo = f(9).t("amor"), Tfin = f(9).t("tambien");
export function dibuja(g, t) {
  p.oscuro(g, "#3a1c1c", "#0e0606");
  const u = su(tr(t, Tamo - 0.3, Tamo + 0.4));
  zoomEn(g, 540, 1050, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 860, 2.1, { cara: k.expresion("ora", "paz", u), pose: "manos al pecho", luz: u, semilla: 13 });
    k.brillo(g, medio(s)[0], medio(s)[1] - 30, 340, "255,140,120", 0.8 * u);
    p.corazonLuz(g, medio(s)[0], medio(s)[1] - 30, 46, { al: u });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
