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
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…es tener a alguien con quien compartir la vida.» Barrido a la mesa familiar: todos cenan juntos y se ríen.
export const desde = (vv) => vv.frase(11).t("tener");
export const entrada = "barrido";
const T0 = f(11).t("tener"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1300, mz(1.05, 1.15, su(tr(t, T0, Tfin))), () => {
    const L = [[p.ABUELA, 110], [p.PAPA, 280], [p.MAMA, 800], [p.ESPOSO, 975]];
    L.forEach(([P, x], i) => p.quien(g, t, P, x, 1700, 1.0, { postura: "sentada", silla: false, cara: "ríe", habla: 0.4, pose: { izq: [-80, 220], der: [80, 220] }, giro: x < 540 ? 0.3 : -0.3, semilla: 20 + i }));
    p.quien(g, t, p.ELLA, 450, 1700, 1.05, { postura: "sentada", silla: false, cara: "feliz", pose: { izq: [-80, 220], der: [80, 220] }, semilla: 2 });
    p.quien(g, t, p.HIJA, 620, 1720, 0.95, { postura: "sentada", silla: false, cara: "ríe", pose: "brazos abiertos", semilla: 9 });
    g.fillStyle = "#6a3e22"; g.fillRect(-100, 1560, 1280, 36); g.fillStyle = "#3a2214"; g.fillRect(-100, 1596, 1280, 500);
    for (const x of [140, 320, 480, 640, 800, 960]) { g.fillStyle = "#f2ece2"; g.beginPath(); g.ellipse(x, 1560, 60, 14, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#c88a40"; g.beginPath(); g.ellipse(560, 1550, 100, 30, 0, 0, Math.PI * 2); g.fill();
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
