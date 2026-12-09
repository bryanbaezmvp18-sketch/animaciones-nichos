import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «ayúdame a mantener viva la esperanza.» Destello: tiene en las manos una vela casi apagada; en «viva» la llama vuelve a
// crecer y detrás se enciende el resplandor de la Virgen.
export const desde = (vv) => vv.frase(6).t("ayudame");
export const entrada = "destello";
const T0 = f(6).t("ayudame"), Tvi = f(6).t("viva"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { oscuro: 0.55, z0: 1.2, z1: 1.26 });
  const u = su(tr(t, Tvi - 0.2, Tvi + 0.6));
  p.resplandor(g, t, 540, 900, 700, 1100, 0.6 * u);
  const s = p.elCara(g, t, 540, 820, 2.0, { cara: k.expresion("triste", "esperanza", u), pose: "sostiene", luz: u, semilla: 2 });
  const [mx, my] = p.medio(s);
  m.vela(g, t, mx, my + 10, 1.6, 0.6, mz(0.25, 1, u));
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
