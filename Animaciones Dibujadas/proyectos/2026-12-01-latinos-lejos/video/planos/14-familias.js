import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Protege a las familias que dejaron atrás» Barrido a la casa de su tierra: su familia junta, bajo una cúpula de luz.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tfam = f(6).t("familias"), Tfin = f(6).t("y");
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  Q(g, t, p.MAMA, 300, 1820, 0.95, { cara: "paz", pose: "orando", giro: 0.3, semilla: 4 });
  Q(g, t, p.ESPOSA, 560, 1820, 0.98, { cara: "paz", pose: "orando", semilla: 5 });
  Q(g, t, p.HIJA, 800, 1840, 0.78, { cara: "paz", pose: "orando", giro: -0.3, semilla: 6 });
  p.cupula(g, t, 550, 1820, 560, su(tr(t, Tfam - 0.4, Tfam + 0.4)));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
