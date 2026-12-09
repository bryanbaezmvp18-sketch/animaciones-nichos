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
const mesa = (g) => { g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600); };
const lampara = (g) => { g.fillStyle = "#2a1c14"; g.fillRect(860, 1180, 14, 220); g.fillStyle = "#e8c48a"; g.beginPath(); g.moveTo(790, 1180); g.lineTo(930, 1180); g.lineTo(890, 1100); g.lineTo(830, 1100); g.closePath(); g.fill(); k.luzCalida(g, 860, 1180, 700, 0.9); };
// «…y la mente llena de preocupaciones.» Zoom al primer plano: ora con los ojos cerrados y las preocupaciones (dinero, casa,
// reloj) le llenan la cabeza.
export const desde = (vv) => vv.frase(2).t("y");
export const entrada = "zoom";
const T0 = f(2).t("y"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  noche(g);
  const s = p.elCara(g, t, 540, 1180, 1.7, { cara: "ora", pose: "orando", semilla: 7 });
  p.pensamientos(g, t, s.cabeza[0], s.cabeza[1] - 60, tr(t, T0, Tfin), ["dinero", "casa", "reloj", "dinero", "pregunta"], { radio: 360 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
