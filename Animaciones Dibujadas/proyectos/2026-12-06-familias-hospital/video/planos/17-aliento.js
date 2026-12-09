import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y que necesitan una palabra de aliento.» Barrido: una amiga llega, abraza a la madre y le dice «Aquí estoy contigo».
export const desde = (vv) => vv.frase(8).t("y");
export const entrada = "barrido";
const T0 = f(8).t("y"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const j = su(tr(t, T0 + 0.2, T0 + 0.9));
  k.abrazoLado(g, t, M.AMIGA, M.MADRE, 540, 1880, 1.1, { caraA: "sonrie", caraB: k.expresion("triste", "paz", j), juntos: j, luz: 0.3 });
  M.globoTexto(g, "Aquí estoy contigo", 520, 760, su(tr(t, f(8).t("palabra") - 0.3, f(8).t("palabra") + 0.2)));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
