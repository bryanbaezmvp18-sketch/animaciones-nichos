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
// «Porque mis deudas pueden ser grandes, pero mi confianza en ti es mayor. Amén.» Zoom: una pila enorme de facturas a un lado;
// en «mayor» una luz más grande todavía lo envuelve a él y a su familia. «AMÉN».
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "zoom";
const T0 = f(11).inicio, Tgra = f(11).t("grandes"), Tcon = f(11).t("confianza"), Tmay = f(11).t("mayor"), Tamen = f(12).inicio, FIN = v.duracion;
export function dibuja(g, t) {
  const c = { x: 540, y: 1280, z: mz(1.15, 0.95, su(tr(t, T0, FIN))) };
  const luz = su(tr(t, Tcon - 0.3, Tmay + 0.3));
  p.amanecer(g, t, c, 0.5 + 0.5 * luz);
  p.conCam(g, c, (g) => {
    p.pilaFacturas(g, t, 170, 1700, 300 + 500 * su(tr(t, T0, Tgra + 0.3)));
    k.brillo(g, 600, 1300, 600 + 900 * luz, "255,214,150", 0.8 * luz);
    p.abrazoLado(g, t, p.EL, p.ESPOSA, 600, 1740, 1.0, { juntos: 1, caraA: k.expresion("esperanza", "feliz", luz), caraB: "feliz", luz });
    k.figura(g, 880, 1760, { ...p.HIJA, cara: "ríe", pose: "brazos abiertos", t, esc: 0.8, luz, semilla: 4 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
