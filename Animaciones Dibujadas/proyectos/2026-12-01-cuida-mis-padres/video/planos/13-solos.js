import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «Cuando se sientan solos, abrázalos con tu amor.» Destello: su mamá sola junto a la ventana, de noche; en «abrázalos» unas
// manos de luz la abrazan por los hombros y ella sonríe.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Tabr = f(6).t("abrazalos"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.5, tinte: "120,140,200", tinteAl: 0.35, z0: 1.12, z1: 1.2 });
  const u = su(tr(t, Tabr - 0.3, Tabr + 0.4));
  const s = Q(g, t, MA, 540, 1830, 1.05, { cara: k.expresion("triste", "paz", u), pose: "se abraza", luz: u, semilla: 5 });
  m.manoLuz(g, s.hombros[0][0] - 20, s.hombros[0][1] - 40, 0.75, -2.6, u); m.manoLuz(g, s.hombros[1][0] + 20, s.hombros[1][1] - 40, 0.75, 2.6, u);
  k.luzCalida(g, s.cabeza[0], s.cabeza[1] + 100, 600, 0.8 * u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
