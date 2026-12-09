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
// «Has enfrentado problemas que parecían imposibles,» Barrido: frente a un muro enorme, firme; en «imposibles» el muro se
// agrieta con luz.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Timp = f(3).t("imposibles"), Tfin = f(3).t("perdido") - 0.16;
export function dibuja(g, t) {
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Timp + 0.1, 0.04), () => {
    p.muro(g, t, tr(t, Timp - 0.1, Timp + 0.7), 0.4);
    k.figura(g, 540, 1800, { ...p.ELLA, cara: k.expresion({ enojo: 0.5, sonrisa: -0.1 }, "esperanza", su(tr(t, Timp + 0.2, Tfin))), pose: "en la cintura", t, esc: 0.95, luz: su(tr(t, Timp, Tfin)), semilla: 5 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
