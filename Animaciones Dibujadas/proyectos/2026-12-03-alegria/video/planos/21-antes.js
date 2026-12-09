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
// «Señor, quizás nunca vuelva a ser exactamente la persona que era antes…» Destello: sostiene una foto de cuando era niño y la
// mira con nostalgia.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tfin = f(9).t("pero");
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.45, z0: 1.15, z1: 1.2 });
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 880, 2.0, { cara: "triste", pose: "sostiene", semilla: 23 });
    const [mx, my] = medio(s);
    g.save(); g.translate(mx, my - 40); g.scale(0.7, 0.7);
    g.fillStyle = "#f6f0e2"; g.fillRect(-150, -170, 300, 340); g.save(); g.beginPath(); g.rect(-130, -150, 260, 240); g.clip();
    g.fillStyle = "#9ad0f0"; g.fillRect(-130, -150, 260, 240); g.fillStyle = "#7aa84a"; g.fillRect(-130, 40, 260, 60);
    k.figura(g, 0, 70, { ...p.NINO, cara: "ríe", pose: "brazos abiertos", t, esc: 0.32, sombra: false });
    g.restore(); g.save(); g.globalCompositeOperation = "color"; g.fillStyle = "rgba(170,120,60,0.4)"; g.fillRect(-130, -150, 260, 240); g.restore(); g.restore();
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
