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
// «…que el dinero no puede comprar.» Barrido: llueven monedas y billetes sobre un corazón dorado que dice ALEGRÍA… y rebotan:
// no se puede comprar.
export const desde = (vv) => vv.frase(2).t("dinero");
export const entrada = "barrido";
const T0 = f(2).t("dinero"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2236", "#0a0810");
  k.luzCalida(g, 540, 1100, 800, 0.5);
  zoomEn(g, 540, 1100, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    p.corazonLuz(g, 540, 1150, 170, { al: 1 });
    g.fillStyle = "#fff"; g.font = "800 64px Figtree"; g.textAlign = "center"; g.fillText("ALEGRÍA", 540, 1170);
    const az = k.azar(19); for (let i = 0; i < 16; i++) { const d = az() * 0.8, v_ = tr(t, T0 + d, T0 + d + 1.0); if (v_ <= 0 || v_ >= 1) continue; const lado = az() < 0.5 ? -1 : 1, x = 540 + lado * (60 + az() * 120) + lado * v_ * v_ * 500, y = v_ < 0.5 ? mz(300, 950, v_ * 2) : 950 - Math.sin((v_ - 0.5) * 2 * Math.PI) * 260 + (v_ - 0.5) * 900; g.save(); g.translate(x, y); g.rotate(t * 4 + i); if (i % 3) { g.fillStyle = "#e8b84a"; g.beginPath(); g.ellipse(0, 0, 26, 26 * Math.abs(Math.cos(t * 5 + i)), 0, 0, Math.PI * 2); g.fill(); } else { g.fillStyle = "#6aa86a"; g.fillRect(-44, -20, 88, 40); } g.restore(); }
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
