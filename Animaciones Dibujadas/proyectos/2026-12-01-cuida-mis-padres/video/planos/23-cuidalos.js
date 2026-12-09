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
// «Señor, cuida a mis padres hasta el día en que pueda volver a abrazarlos.» Barrido: sus padres duermen tranquilos; una figura
// de luz vela su sueño junto a la ventana.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "barrido";
const T0 = f(13).inicio, Tcui = f(13).t("cuida"), Tfin = f(14).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.3, z0: 1.1, z1: 1.18 });
  const u = su(tr(t, Tcui - 0.6, Tcui + 0.6)) ** 2;
  p.figuraLuz(g, t, 820, 1780, 0.95, u, { pose: "manos al pecho", giro: -0.4 });
  Q(g, t, PA, 380, 1760, 0.85, { postura: "sentada", silla: false, cara: "paz", pose: "manos al pecho", inclina: 0.15, semilla: 4 });
  Q(g, t, MA, 600, 1760, 0.82, { postura: "sentada", silla: false, cara: "paz", pose: "manos al pecho", inclina: -0.15, semilla: 5 });
  p.cupula(g, t, 490, 1760, 380, u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
