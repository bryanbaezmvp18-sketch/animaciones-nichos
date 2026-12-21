import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as al from "../alegria.js";
import * as vo from "../volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const piedras = (g, x, y, s, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «y esperanza cuando todo parezca perdido.» Destello al campo: de rodillas, llora; donde caen sus lágrimas crecen
// flores de colores una a una y sale el sol; ella sonríe con esperanza.
export const desde = (vv) => vv.frase(6).t("y");
export const entrada = "destello";
const T0 = f(6).t("y"), Tes = f(6).t("esperanza"), Tfin = f(7).inicio;
const FL = [[180, "#ef6a8a"], [330, "#F2A65A"], [750, "#b384e0"], [900, "#ef6a6a"], [440, "#f2e06a"], [640, "#6ab0ef"]];
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.12, z1: 1.2 });
  const u = su(tr(t, Tes - 0.2, Tes + 0.5));
  k.brillo(g, 540, 1400, 700, "255,226,170", 0.5 * u);
  ella(g, t, 540, 1900, 1.2, { postura: "arrodillada", cara: k.expresion("llora", "esperanza", su(tr(t, Tes, Tfin - 0.6))), pose: "manos al pecho", luz: u * 0.5 });
  FL.forEach(([x, c], i) => { const a = su(tr(t, Tes + 0.1 + i * 0.3, Tes + 0.8 + i * 0.3)); if (a > 0) p.florCrece(g, t, x, 1920, 260, a, c, 1.1); });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
