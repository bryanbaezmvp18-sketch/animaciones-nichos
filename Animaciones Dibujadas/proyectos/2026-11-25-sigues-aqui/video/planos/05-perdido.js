import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as mi from "../miedo.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// «…has perdido personas» Barrido: una silla vacía con una luz tenue; ella le pone la mano encima, triste.
export const desde = (vv) => vv.frase(3).t("perdido") - 0.16;
export const entrada = "barrido";
const T0 = f(3).t("perdido") - 0.16, Tfin = f(3).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    p.sillaVacia(g, t, 720, 1760, 1.1, 1);
    k.figura(g, 380, 1780, { ...p.ELLA, cara: "triste", pose: "mano extendida", giro: 0.45, t, esc: 1.1, semilla: 6 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
