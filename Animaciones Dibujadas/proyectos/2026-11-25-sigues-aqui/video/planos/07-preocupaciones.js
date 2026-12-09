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
// «Y aunque todavía tengas preocupaciones,» Zoom: mira arriba y las preocupaciones se juntan en nubes a su alrededor.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "zoom";
const T0 = f(4).inicio, Tfin = f(4).t("no");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  const s = p.ella(g, t, 540, 1180, 1.8, { cara: { triste: 0.6, alza: 0.6, sonrisa: -0.2 }, semilla: 8 });
  p.pensamientos(g, t, s.cabeza[0], s.cabeza[1] - 60, tr(t, T0, Tfin - 0.3), ["reloj", "dinero", "casa", "pregunta"], { radio: 360 });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
