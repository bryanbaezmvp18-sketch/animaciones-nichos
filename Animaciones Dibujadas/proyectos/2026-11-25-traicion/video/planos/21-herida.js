import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «Porque la persona equivocada puede haberte dejado una herida,» Barrido: su corazón con la cicatriz, ahora unida con oro.
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "barrido";
const T0 = f(14).inicio, Ther = f(14).t("herida"), Tfin = f(14).t("pero");
export function dibuja(g, t) {
  p.oscuro(g, "#2a1614", "#080505");
  zoomEn(g, 540, 1150, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => p.corazon(g, t, 540, 1150, 240, { grietas: 1, oro: 0.5 + 0.5 * su(tr(t, Ther - 0.2, Tfin)), brillo: 0.6 }));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
