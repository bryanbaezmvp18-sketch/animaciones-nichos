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
// «…la salud en mi familia» Barrido: su hija juega y salta, sana y feliz; un corazón de luz late sobre ella.
export const desde = (vv) => vv.frase(6).t("la");
export const entrada = "barrido";
const T0 = f(6).t("la"), Tfin = f(6).t("y");
export function dibuja(g, t) {
  calido(g);
  const salto = Math.abs(Math.sin((t - T0) * 7)) * 60;
  zoomEn(g, 540, 1300, mz(1.05, 1.15, su(tr(t, T0, Tfin))), () => {
    k.figura(g, 360, 1800, { ...p.ESPOSA, cara: "feliz", pose: "manos al pecho", giro: 0.35, t, esc: 1.05, semilla: 3 });
    const s = k.figura(g, 700, 1820 - salto, { ...p.HIJA, cara: "ríe", pose: "manos al cielo", t, esc: 1.0, semilla: 4 });
    p.corazonLuz(g, s.cabeza[0], s.cabeza[1] - 160, 40, { al: 1 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
