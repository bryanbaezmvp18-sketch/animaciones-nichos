import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Tú sabes cuánto los amo» Barrido a la sala: madre e hijo se abrazan; suben corazones.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tfin = f(4).t("y");
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.abrazoLado(g, t, M.MADRE, M.HIJO, 540, 1880, 1.1, { caraA: "feliz", caraB: "paz", juntos: su(tr(t, T0, T0 + 0.6)), luz: 0.4 });
  p.corazonesSuben(g, t, 540, 900, su(tr(t, T0 + 0.3, T0 + 1)));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
