import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «Porque hay algo que el dinero nunca podrá comprar…» Destello: monedas y billetes caen junto a un reloj que no se detiene;
// el dinero no alcanza para comprar tiempo. «TIEMPO».
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tdin = f(2).t("dinero"), Tfin = f(2).t("tiempo") - 0.12;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  zoomEn(g, 540, 1150, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    p.reloj(g, (t - T0) * 20, 540, 1050, 260, 8);
    const az = k.azar(13); for (let i = 0; i < 22; i++) { const d = az() * 0.6, v_ = tr(t, T0 + d, T0 + d + 1.2); if (v_ <= 0) continue; const x = 120 + az() * 840, y = mz(400, 1750, v_ * v_); g.save(); g.translate(x, y); g.rotate(t * 3 + i); if (i % 3) { g.fillStyle = "#e8b84a"; g.beginPath(); g.ellipse(0, 0, 28, 28 * Math.abs(Math.cos(t * 5 + i)), 0, 0, Math.PI * 2); g.fill(); } else { g.fillStyle = "#6aa86a"; g.fillRect(-46, -22, 92, 44); g.fillStyle = "#3a7a3a"; g.fillRect(-12, -12, 24, 24); } g.restore(); }
  });
  k.palabraAnimada(g, "TIEMPO", 540, 1600, t, Tdin + 0.2, { tam: 120 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
