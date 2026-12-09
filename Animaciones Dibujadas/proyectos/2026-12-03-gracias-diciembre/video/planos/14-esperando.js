import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «…y hubo oraciones cuya respuesta todavía estoy esperando.» Barrido: de rodillas bajo el cielo estrellado; sus oraciones
// suben como lucecitas y el reloj sigue corriendo.
export const desde = (vv) => vv.frase(6).t("oraciones");
export const entrada = "barrido";
const T0 = f(6).t("oraciones"), Tesp = f(6).t("esperando"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cielo-estrellado", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const az = k.azar(41); for (let i = 0; i < 16; i++) { const d = az() * 1.6, u = tr(t, T0 + d, T0 + d + 1.8); if (u <= 0 || u >= 1) continue; k.brillo(g, 540 + (az() - 0.5) * 300 + Math.sin(u * 6 + i) * 30, 1300 - u * 1000, 18, "255,226,170", Math.sin(Math.PI * u)); }
  p.reloj(g, (t - T0) * 6, 860, 520, 90, 2);
  p.el(g, t, 540, 1840, 1.1, { postura: "arrodillada", cara: k.expresion("ora arriba", "triste", su(tr(t, Tesp - 0.3, Tfin))), pose: "orando alto", semilla: 14 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
