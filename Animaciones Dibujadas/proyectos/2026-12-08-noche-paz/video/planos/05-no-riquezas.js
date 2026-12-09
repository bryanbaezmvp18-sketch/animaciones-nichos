import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Dios mío, esta noche no te pido riquezas ni grandes milagros…» Destello: de rodillas junto a la cama ora; a su lado flotan billetes y monedas… y se desvanecen: no los pide.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "destello";
const T0 = f(3).inicio, Tfin = f(3).t("solamente");
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.02, 1.1, u(t)), () => {
    p.cuartoNoche(g, t);
    p.el(g, t, 380, 1700, 1.1, { postura: "arrodillada", cara: "ora", pose: "orando", giro: 0.3, semilla: 5 });
    const ap = su(tr(t, f(3).t("riquezas") - 0.2, f(3).t("riquezas") + 0.3)), va = 1 - su(tr(t, f(3).t("ni"), f(3).t("milagros") + 0.4));
    [["billetes", 760, 1040, 0.9], ["monedas", 880, 1180, 0.8], ["billetes", 700, 1240, 0.7]].forEach(([o, x, y, e], i) => k.objeto(g, o, x, y - 40 * Math.sin(t * 1.5 + i) - (1 - va) * 200, e, { al: ap * va, rot: Math.sin(t + i) * 0.2 }));
    k.objeto(g, "estrella-navidad", 800, 760, 1.0, { al: su(tr(t, f(3).t("grandes"), f(3).t("milagros"))) * (1 - su(tr(t, f(3).t("milagros") + 0.3, f(3).t("milagros") + 0.75))) });
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
