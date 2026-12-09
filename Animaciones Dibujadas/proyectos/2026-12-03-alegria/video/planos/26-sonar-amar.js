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
// «…soñar, amar» Barrido: bajo el cielo estrellado, abrazado a su esposa, señala una estrella fugaz; un corazón brilla entre
// los dos.
export const desde = (vv) => vv.frase(11).t("sonar");
export const entrada = "barrido";
const T0 = f(11).t("sonar"), Tama = f(11).t("amar"), Tfin = f(11).t("disfrutar");
export function dibuja(g, t) {
  p.fondo(g, "cielo-estrellado", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const e = tr(t, T0 + 0.1, T0 + 0.9); if (e > 0 && e < 1) { const x = mz(200, 900, e), y = mz(300, 600, e); g.strokeStyle = `rgba(255,240,200,${Math.sin(Math.PI * e)})`; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 160, y - 70); g.lineTo(x, y); g.stroke(); k.brillo(g, x, y, 50, "255,240,200", Math.sin(Math.PI * e)); }
  k.abrazoLado(g, t, p.EL, p.ESPOSA, 540, 1830, 1.05, { juntos: 1, caraA: "feliz", caraB: "feliz", luz: 0.4 });
  const u = su(tr(t, Tama - 0.2, Tama + 0.3)); p.corazonLuz(g, 540, 1100, 60, { al: u });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
