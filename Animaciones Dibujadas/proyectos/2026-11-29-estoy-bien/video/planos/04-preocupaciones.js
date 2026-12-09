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
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…y lleno de preocupaciones.» Zoom al primer plano: ora con los ojos cerrados y las preocupaciones lo rodean.
export const desde = (vv) => vv.frase(2).t("y");
export const entrada = "zoom";
const T0 = f(2).t("y"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.capilla(g, t, 0.5); g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(0, 0, 1080, 1920);
  const s = p.elCara(g, t, 540, 1180, 1.7, { cara: "ora", pose: "orando", luz: 0.5, semilla: 4 });
  ca_pens(g, t, s, tr(t, T0, Tfin));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
import * as ca from "../cansado.js";
function ca_pens(g, t, s, u) { ca.pensamientos(g, t, s.cabeza[0], s.cabeza[1] - 60, u, ["dinero", "casa", "reloj", "corazon", "pregunta"], { radio: 360 }); }
