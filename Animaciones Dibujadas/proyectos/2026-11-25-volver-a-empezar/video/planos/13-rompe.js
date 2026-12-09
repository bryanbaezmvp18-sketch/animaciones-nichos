import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «A veces, lo que se rompe no vuelve a ser como antes…» Barrido: una vasija azul cae y se rompe en pedazos.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Trom = f(8).t("rompe"), Tfin = f(8).t("pero");
export function dibuja(g, t) {
  p.oscuro(g, "#24202e", "#08060c");
  const cae = su(tr(t, T0, Trom));
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Trom + 0.05, 0.05), () => {
    g.fillStyle = "#14121a"; g.fillRect(0, 1640, 1080, 280);
    p.vasija(g, t, 540, mz(900, 1440, cae * cae), 1.0, { rompe: su(tr(t, Trom, Trom + 0.6)) });
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
