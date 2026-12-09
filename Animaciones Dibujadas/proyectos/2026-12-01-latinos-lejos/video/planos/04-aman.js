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
// «…y de las personas que más aman.» Barrido a la casa de su tierra: su mamá, su esposa y su hija miran su foto con cariño.
export const desde = (vv) => vv.frase(2).t("y");
export const entrada = "barrido";
const T0 = f(2).t("y"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  Q(g, t, p.MAMA, 280, 1820, 0.95, { cara: "sonrie", pose: "manos al pecho", giro: 0.3, semilla: 4 });
  const s = Q(g, t, p.ESPOSA, 560, 1820, 0.98, { cara: "sonrie", pose: "sostiene", semilla: 5 });
  Q(g, t, p.HIJA, 820, 1840, 0.78, { cara: "feliz", pose: "manos al pecho", giro: -0.3, semilla: 6 });
  const [mx, my] = medio(s); g.fillStyle = "#6a4428"; g.fillRect(mx - 60, my - 120, 120, 96); g.fillStyle = "#f6c890"; g.fillRect(mx - 50, my - 110, 100, 76); k.figura(g, mx, my - 40, { ...p.EL, cara: "sonrie", t, esc: 0.11, sombra: false });
  p.corazonesSuben(g, t, 560, 1300, tr(t, T0 + 0.3, Tfin + 0.3));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
