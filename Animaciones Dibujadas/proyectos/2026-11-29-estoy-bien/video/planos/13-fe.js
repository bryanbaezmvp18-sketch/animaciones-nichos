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
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…porque todavía tengo fe.» Zoom al primer plano: en sus manos se enciende una llama pequeña.
export const desde = (vv) => vv.frase(7).t("porque");
export const entrada = "zoom";
const T0 = f(7).t("porque"), Tfe = f(7).t("fe"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1a1210", "#050303");
  const ll = su(tr(t, Tfe - 0.4, Tfe + 0.2));
  zoomEn(g, 540, 1100, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 880, 2.0, { cara: k.expresion("ora", "esperanza", ll), pose: "sostiene", luz: ll, semilla: 12 });
    m.vela(g, t, medio(s)[0], medio(s)[1] - 20, 1.3, 0.7, ll);
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
