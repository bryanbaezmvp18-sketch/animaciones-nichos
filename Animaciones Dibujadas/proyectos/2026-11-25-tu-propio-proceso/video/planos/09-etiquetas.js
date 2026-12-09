import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «No estás atrasado. No estás fracasando.» Barrido: le pegan la etiqueta «ATRASADA»; en el segundo «No» se tacha y se
// cae; lo mismo con «FRACASANDO». Ella respira y se endereza.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tatr = f(5).t("atrasado"), Tno2 = f(5).t("fracasando") - 0.5, Tfra = f(5).t("fracasando"), Tfin = f(5).t("simplemente");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  const libre = su(tr(t, Tfra + 0.5, Tfin));
  k.luzCalida(g, 540, 1100, 900, 0.3 + 0.5 * libre);
  p.ella(g, t, 540, 1080, 1.55, { cara: k.expresion("triste", "esperanza", libre), pose: k.poseFrente("abajo", "manos al pecho", libre), luz: libre, semilla: 5 });
  p.etiqueta(g, "ATRASADA", 420, 1420, -0.18, tr(t, Tatr - 0.25, Tatr + 0.1), tr(t, Tno2 + 0.3, Tno2 + 1.2), tr(t, Tno2 - 0.1, Tno2 + 0.3));
  p.etiqueta(g, "FRACASANDO", 650, 1600, 0.14, tr(t, Tfra - 0.25, Tfra + 0.1), tr(t, Tfra + 0.75, Tfin + 0.2), tr(t, Tfra + 0.35, Tfra + 0.75));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
