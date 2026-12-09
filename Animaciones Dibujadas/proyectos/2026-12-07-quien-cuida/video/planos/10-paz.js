import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «…llena su corazón de paz» Fundido a la playa al atardecer: sentada en la arena frente al mar en calma; su corazón se
// enciende.
export const desde = (vv) => vv.frase(4).t("llena");
export const entrada = "fundido";
const T0 = f(4).t("llena"), Tpaz = f(4).t("paz"), Tfin = f(4).t("y");
export function dibuja(g, t) {
  p.fondo(g, "playa-atardecer", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  const u = su(tr(t, T0, Tpaz + 0.2));
  const s = p.ella(g, t, 540, 1800, 1.05, { postura: "sentada", silla: false, cara: k.expresion("triste", "paz", u), pose: "manos al pecho", luz: u, semilla: 14 });
  p.corazonLuz(g, medio(s)[0], medio(s)[1] - 20, mz(14, 48, u), { al: u });
  k.brillo(g, medio(s)[0], medio(s)[1] - 20, 300, "255,180,170", 0.5 * u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
