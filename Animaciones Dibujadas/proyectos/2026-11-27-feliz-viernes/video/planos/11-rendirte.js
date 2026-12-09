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
// «…y hubo momentos en los que pensaste en rendirte.» Barrido: sentada en el suelo, llora con una banderita blanca en la
// mano, a punto de soltarla.
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "barrido";
const T0 = f(5).t("y"), Tren = f(5).t("rendirte"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c1a24", "#05050a");
  zoomEn(g, 540, 1300, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => {
    const s = k.figura(g, 540, 1780, { ...p.ELLA, postura: "arrodillada", cara: "llora", pose: { izq: [-70, 120], der: [150, 60] }, inclina: 0.1, t, esc: 1.3, semilla: 6 });
    p.banderaBlanca(g, t, s.manoDer[0], s.manoDer[1], 1.3, su(tr(t, T0, T0 + 0.4)));
  });
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
