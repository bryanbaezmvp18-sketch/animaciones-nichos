import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const nube = (g, t, x, y, s, al, llueve = 1) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.strokeStyle = "rgba(150,190,230,0.8)"; g.lineWidth = 4; for (let i = 0; i < 14; i++) { const xx = x + (((i * 53) % 260) - 130) * s, yy = y + 40 * s + ((t * 700 + i * 97) % (360 * s)); if (llueve > 0) { g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx - 6, yy + 26); g.stroke(); } } g.fillStyle = "#9aa4b4"; [[-90, 10, 70], [-20, -20, 90], [70, 5, 75], [0, 25, 80]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill(); }); g.restore(); };
const piedras = (g, x, y, s, al = 1) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «permite que poco a poco florezca la esperanza.» Destello: donde cayeron sus lágrimas crecen flores, una a una; ella
// sonríe con esperanza.
export const desde = (vv) => vv.frase(9).t("permite");
export const entrada = "destello";
const T0 = f(9).t("permite"), Tes = f(9).t("esperanza"), Tfin = f(10).inicio;
const FL = [[180, "#ef6a8a"], [330, "#F2A65A"], [750, "#b384e0"], [900, "#ef6a6a"], [440, "#f2e06a"], [640, "#6ab0ef"]];
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, f(9).inicio, Tfin, { z0: 1.12, z1: 1.18 });
  const u = su(tr(t, Tes - 0.4, Tes + 0.3));
  k.brillo(g, 540, 1400, 700, "255,226,170", 0.5 * u);
  ella(g, t, 540, 1900, 1.2, { postura: "arrodillada", cara: k.expresion("llora", "esperanza", su(tr(t, T0, Tes))), pose: "manos al pecho", luz: u * 0.5 });
  FL.forEach(([x, c], i) => { const a = su(tr(t, T0 + 0.2 + i * 0.3, T0 + 0.9 + i * 0.3)); if (a > 0) p.florCrece(g, t, x, 1920, 260, a, c, 1.1); });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
