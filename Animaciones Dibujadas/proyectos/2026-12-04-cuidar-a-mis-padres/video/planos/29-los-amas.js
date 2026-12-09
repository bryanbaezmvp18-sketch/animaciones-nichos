import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «cuánto los amas.» Barrido: el celular llama a «Mamá» y ella contesta; la pantalla se llena de corazones.
export const desde = (vv) => vv.frase(11).t("cuanto");
export const entrada = "barrido";
const T0 = f(11).t("cuanto"), Tam = f(11).t("amas"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.45, z0: 1.12, z1: 1.18 });
  const habla = t > Tam - 0.1;
  p.celularGrande(g, t, 540, 1150, mz(1.0, 1.08, su(tr(t, T0, Tfin))), habla ? "habla" : "llamada", 0, "Mamá");
  p.corazonesSuben(g, t, 540, 1500, tr(t, Tam, Tfin + 0.6));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
