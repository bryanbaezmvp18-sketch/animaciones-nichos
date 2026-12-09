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
// «…pero a veces parece que nada sale como espero.» Barrido: sostiene su plan en un papel y en «nada» se rompe en dos.
export const desde = (vv) => vv.frase(5).t("pero");
export const entrada = "barrido";
const T0 = f(5).t("pero"), Tnad = f(5).t("nada"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c1c2a", "#08080e");
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 900, 1.9, { cara: k.expresion("esperanza", "triste", su(tr(t, Tnad, Tfin))), pose: "sostiene", semilla: 13 });
    p.plan(g, medio(s)[0], medio(s)[1] - 120, 1.3, tr(t, Tnad, Tnad + 0.7));
  });
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
