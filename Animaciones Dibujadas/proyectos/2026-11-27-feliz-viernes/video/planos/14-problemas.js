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
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…enfrentaste problemas» Barrido: frente al muro de sus problemas, firme; el muro se agrieta con luz.
export const desde = (vv) => vv.frase(7).t("enfrentaste");
export const entrada = "barrido";
const T0 = f(7).t("enfrentaste"), Tpro = f(7).t("problemas"), Tfin = f(7).t("encontraste");
export function dibuja(g, t) {
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tpro, 0.04), () => {
    p.muro(g, t, tr(t, Tpro - 0.1, Tfin + 0.2), 0.4);
    k.figura(g, 540, 1800, { ...p.ELLA, cara: { enojo: 0.5, sonrisa: -0.1 }, pose: "en la cintura", t, esc: 0.95, luz: su(tr(t, Tpro, Tfin)), semilla: 8 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
