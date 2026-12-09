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
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Porque quizás nadie sabe cuántas veces…» Barrido: amanece y el despertador suena y tiembla sobre la mesita.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tfin = f(3).t("levantarte");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2a40", "#0a0a14");
  const vib = Math.sin(t * 70) * 10 * (Math.floor(t * 3) % 2);
  zoomEn(g, 540, 1200, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#3a2a20"; g.fillRect(140, 1500, 800, 60); g.fillStyle = "#2a1c14"; g.fillRect(180, 1560, 720, 400);
    g.save(); g.translate(540 + vib, 1240); g.rotate(vib * 0.01);
    g.fillStyle = "#C9372C"; for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * 150, -230, 70, Math.PI, 0); g.fill(); }
    g.fillStyle = "#3a2a20"; g.fillRect(-200, 230, 30, 40); g.fillRect(170, 230, 30, 40);
    g.restore();
    p.reloj(g, t, 540 + vib, 1240, 250, 1);
    for (const sd of [-1, 1]) { g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 8; g.lineCap = "round"; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(540, 1000, 330 + i * 40, sd > 0 ? -0.6 : Math.PI - 0.1, sd > 0 ? 0.1 : Math.PI + 0.6); g.stroke(); } }
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
