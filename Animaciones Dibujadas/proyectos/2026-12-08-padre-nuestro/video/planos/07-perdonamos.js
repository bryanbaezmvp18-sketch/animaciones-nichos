import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…nosotros perdonamos a los que nos ofenden.» Barrido: en el parque, ella y su amiga, que estaban de espaldas, se acercan y se abrazan.
export const desde = (vv) => vv.frase(4).t("nosotros");
export const entrada = "barrido";
const T0 = f(4).t("nosotros"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.08, z1: 1.02 });
  p.abrazoLado(g, t, p.ELLA, p.amiga, 540, 1800, 1.1, { caraA: "paz", caraB: "sonrie", juntos: su(tr(t, f(4).t("perdonamos") - 0.2, f(4).t("perdonamos") + 0.5)), luz: 0.4 });
  p.corazonesSuben(g, t, 540, 1000, tr(t, f(4).t("perdonamos") + 0.3, Tfin + 0.6));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
