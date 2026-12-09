import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «nuevas fuerzas y motivos para sonreír.» Barrido al parque: el hijo, ya sano, abraza a su mamá; vuelan globos y
// pétalos.
export const desde = (vv) => vv.frase(11).t("nuevas");
export const entrada = "barrido";
const T0 = f(11).t("nuevas"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.abrazoLado(g, t, M.MADRE, { ...M.HIJO, tono: "moreno" }, 540, 1880, 1.1, { caraA: "ríe", caraB: "feliz", juntos: su(tr(t, T0, T0 + 0.6)), luz: 0.3 });
  k.objeto(g, "globo", 860, mz(1000, 800, tr(t, T0, Tfin)), 0.8, { t, color: "#e84a5a" });
  k.objeto(g, "globo", 200, mz(1100, 880, tr(t, T0, Tfin)), 0.7, { t: t + 1, color: "#5a9ae8" });
  k.particulas(g, t, { tipo: "petalos", n: 30, viento: 0.8 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
