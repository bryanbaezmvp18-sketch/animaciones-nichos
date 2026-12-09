import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const tenso = (g) => { p.oscuro(g, "#3a1c1c", "#0e0606"); };
const ESP = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSA, ...o, t, esc });
const HIJ = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const GRITA = { izq: [-160, 100], der: [260, 20] };
// «Y si hoy he lastimado a alguien, dame el valor para pedir perdón.» Barrido: le pide perdón a su esposa; en «perdón» ella
// lo abraza.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "barrido";
const T0 = f(12).inicio, Tval = f(12).t("valor"), Tper = f(12).t("perdon"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  calido(g);
  const j = su(tr(t, Tper - 0.4, Tper + 0.4));
  zoomEn(g, 540, 1200, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const w = su(tr(j, 0.3, 0.7));
    if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w;
      ESP(g, t, 760, 1820, 1.2, { cara: "triste", pose: "manos al pecho", giro: -0.45, semilla: 3 });
      p.el(g, t, 330, 1820, 1.2, { cara: { triste: 0.7, sonrisa: -0.1 }, habla: su(tr(t, Tval - 0.3, Tper)) * 0.6, pose: "mano extendida", giro: 0.45, semilla: 18 });
    g.restore(); }
    if (w > 0.001) { g.save(); g.globalAlpha *= w; p.abrazoLado(g, t, p.EL, p.ESPOSA, 540, 1820, 1.25, { juntos: su(tr(j, 0.4, 1)), caraA: "paz", caraB: "paz" }); g.restore(); }
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
