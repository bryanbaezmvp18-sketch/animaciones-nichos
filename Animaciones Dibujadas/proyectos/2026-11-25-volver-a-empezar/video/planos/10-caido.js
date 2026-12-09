import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «No importa cuántas veces hayas caído,» Barrido: se levanta y cae de rodillas, una y otra vez.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const T0 = f(6).inicio, Tcai = f(6).t("caido"), Tfin = f(6).t("ni");
export function dibuja(g, t) {
  p.oscuro(g, "#24202a", "#06060a");
  const ciclo = ((t - T0) / 0.8) % 1, abajo = Math.sin(Math.PI * Math.min(1, ciclo * 1.4)) ** 2;
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tcai, 0.05), () => {
    const o = { ...p.ELLA, t, esc: 1.2, semilla: 13 };
    dos(g, su(tr(abajo, 0.3, 0.7)), () => k.figura(g, 540, 1780, { ...o, postura: "de pie", cara: "cansada", pose: "abajo" }), () => k.figura(g, 540, 1780, { ...o, postura: "arrodillada", cara: "llora", pose: "cara en las manos", inclina: 0.1 }));
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
