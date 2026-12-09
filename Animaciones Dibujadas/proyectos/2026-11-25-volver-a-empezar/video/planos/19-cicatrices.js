import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «No te avergüences de tus cicatrices, porque también cuentan la historia de todo lo que has superado.» Zoom: su corazón
// lleva cicatrices de oro; en «historia» se encienden a su alrededor los recuerdos de lo que superó.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "zoom";
const T0 = f(11).inicio, Tcic = f(11).t("cicatrices"), This = f(11).t("historia"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2418", "#0e0806");
  k.luzCalida(g, 540, 1100, 900, 0.6);
  zoomEn(g, 540, 1150, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 1150, 1.55, { cara: k.expresion("preocupada", "sonrie", su(tr(t, Tcic, This))), pose: "abajo", luz: 0.7, semilla: 19 });
    p.corazon(g, t, s.pecho[0], s.pecho[1] - 10, 60, { grietas: 1, oro: 1, brillo: 0.8 });
    p.recuerdos(g, t, s.cabeza[0], s.cabeza[1] + 40, tr(t, This - 0.3, Tfin));
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
