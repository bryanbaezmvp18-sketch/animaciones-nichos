import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => { p.oscuro(g, "#1c1a2a", "#05050a"); };
const luzArriba = (g, t, a) => { k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * a); k.luzCalida(g, 540, 600, 900, 0.8 * a); };
// «…cuando por dentro siento que todo se derrumba.» Destello: detrás de él, la casa de ladrillos se derrumba pieza a pieza.
export const desde = (vv) => vv.frase(3).t("cuando");
export const entrada = "destello";
const T0 = f(3).t("cuando"), Tder = f(3).t("derrumba"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tder, 0.05), () => {
    p.ruinas(g, t, 1 - su(tr(t, T0 + 0.3, Tder + 0.4)), { cielo: 0 });
    p.el(g, t, 900, 1800, 0.75, { cara: "triste", pose: "se abraza", giro: -0.4, semilla: 10 });
  });
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
