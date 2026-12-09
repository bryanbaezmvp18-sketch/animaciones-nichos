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
// «…y rodéala de personas que también sepan cuidarla.» Barrido hacia arriba: por fin la cuidan a ella: su amiga le trae un té,
// su amigo le pone una manta y la niña la abraza.
export const desde = (vv) => vv.frase(4).t("y");
export const entrada = "barrido-v";
const T0 = f(4).t("y"), Tcui = f(4).t("cuidarla"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const a = (i) => su(tr(t, T0 + 0.2 + i * 0.5, T0 + 0.6 + i * 0.5));
  Q(g, t, p.AMIGO, mz(1000, 800, a(1)), 1830, 0.95, { cara: "sonrie", pose: "mano extendida", giro: -0.4, semilla: 15 });
  const s = p.ella(g, t, 520, 1800, 1.0, { postura: "sentada", silla: false, cara: k.expresion("sorpresa", "feliz", a(0)), pose: k.poseFrente("abajo", "sostiene", a(0)), semilla: 16 });
  p.manta(g, 1, s, a(1));
  if (a(0) > 0.01) { g.save(); g.globalAlpha = a(0); const [mx, my] = medio(s); g.fillStyle = "#f6f0e2"; g.fillRect(mx - 30, my - 50, 60, 60); g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 4; g.beginPath(); g.moveTo(mx - 6, my - 60); g.quadraticCurveTo(mx + 10, my - 90, mx - 4, my - 120); g.stroke(); g.restore(); }
  Q(g, t, p.AMIGA, mz(-120, 230, a(0)), 1830, 0.95, { cara: "sonrie", pose: "mano extendida", giro: 0.4, semilla: 17 });
  Q(g, t, p.NINA, mz(1200, 720, a(2)), 1840, 0.85, { cara: "feliz", pose: "brazos abiertos", giro: -0.3, semilla: 18 });
  p.corazonesSuben(g, t, 520, 1300, tr(t, Tcui - 0.4, Tfin + 0.4));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
