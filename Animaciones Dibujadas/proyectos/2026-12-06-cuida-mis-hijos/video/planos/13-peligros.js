import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Protégelos de los peligros,» Barrido a la calle con lluvia: el hijo camina y una burbuja de luz lo rodea; la lluvia no
// lo toca.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tfin = f(6).t("acompáñalos");
export function dibuja(g, t) {
  p.fondo(g, "calle-dia", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  k.objeto(g, "lluvia", 540, 1900, 2.6, { t, ancho: 420, alto: 740 });
  const u = su(tr(t, T0 + 0.3, T0 + 1.0));
  Q(g, t, M.HIJO, 540, 1880, 1.1, { cara: k.expresion("preocupada", "paz", u), pose: "abajo", semilla: 9 });
  g.save(); g.globalAlpha *= u; g.strokeStyle = "rgba(255,226,160,0.8)"; g.lineWidth = 10; g.beginPath(); g.ellipse(540, 1330, 380, 640, 0, 0, Math.PI * 2); g.stroke(); g.restore();
  k.brillo(g, 540, 1330, 600, "255,226,160", 0.35 * u);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
