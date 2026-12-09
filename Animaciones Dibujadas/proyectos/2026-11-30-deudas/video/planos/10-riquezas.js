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
// «Dios mío, no te pido riquezas ni una vida llena de lujos.» Destello: a su alrededor flotan una mansión, un auto, dinero y
// viajes; él niega con la mano, en paz, y las burbujas se alejan.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "destello";
const T0 = f(5).inicio, Tri = f(5).t("riquezas"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  calido(g);
  const no = su(tr(t, Tri - 0.2, Tri + 0.3));
  const s = p.elCara(g, t, 540, 1200, 1.5, { cara: k.expresion("neutra", "paz", no), pose: k.poseFrente("abajo", "mano extendida", no), giro: 0.1, semilla: 12 });
  p.deseos(g, t, s.cabeza[0], s.cabeza[1] - 20, tr(t, T0, Tfin + 0.6), ["casa", "auto", "dinero", "maleta"]);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
