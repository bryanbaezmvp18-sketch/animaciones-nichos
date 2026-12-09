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
// «Dame paciencia para avanzar, fuerzas para seguir luchando y fe para no perder la esperanza.» Barrido: a su lado crece una
// plantita (PACIENCIA), se planta firme (FUERZAS) y en sus manos se enciende una vela (FE).
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tpac = f(9).t("paciencia"), Tfue = f(9).t("fuerzas"), Tfe = f(9).t("fe"), Tfin = f(10).inicio;
import { flor } from "../proceso.js";
export function dibuja(g, t) {
  calido(g);
  const fu = su(tr(t, Tfue - 0.2, Tfue + 0.3)), fe = su(tr(t, Tfe - 0.2, Tfe + 0.3));
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tfue, 0.03), () => {
    g.fillStyle = "#a0502c"; g.fillRect(800, 1700, 120, 90);
    flor(g, t, 860, 1705, 160 + 200 * su(tr(t, Tpac - 0.2, Tfin)), tr(t, Tfue, Tfin), "#ef6a8a", 1.0);
    const s = p.el(g, t, 430, 1800, 1.2, { cara: k.expresion("cansada", "esperanza", fu), pose: fe > 0.2 ? "sostiene" : k.poseFrente("abajo", "en la cintura", fu), luz: fu, semilla: 18 });
    if (fe > 0.2) m.vela(g, t, medio(s)[0], medio(s)[1] - 10, 1.1, 0.7, fe);
  });
  k.palabraAnimada(g, "PACIENCIA", 540, 640, t, Tpac - 0.05, { tam: 90, sale: Tfue - 0.2 });
  k.palabraAnimada(g, "FUERZAS", 540, 640, t, Tfue - 0.05, { tam: 100, sale: Tfe - 0.2 });
  k.palabraAnimada(g, "FE", 540, 640, t, Tfe - 0.05, { tam: 140 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
