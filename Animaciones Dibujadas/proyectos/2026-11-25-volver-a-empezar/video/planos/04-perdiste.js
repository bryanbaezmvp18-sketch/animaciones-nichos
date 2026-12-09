import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «…perdiste algo que amabas» Barrido: la silla vacía con una luz tenue; ella la mira, triste.
export const desde = (vv) => vv.frase(2).t("perdiste");
export const entrada = "barrido";
const T0 = f(2).t("perdiste"), Tfin = f(2).t("o");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.sillaVacia(g, t, 720, 1760, 1.1, 1);
    k.figura(g, 370, 1780, { ...p.ELLA, cara: "triste", pose: "mano al pecho", giro: 0.45, t, esc: 1.1, semilla: 5 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
