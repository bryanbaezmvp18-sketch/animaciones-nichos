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
// «En el nombre de Jesús, amén.» Zoom: la familia abrazada bajo las luces de Navidad; luz dorada. «AMÉN».
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "zoom";
const T0 = f(14).inicio, Tamen = f(14).t("amen"), FIN = v.duracion;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, FIN, { z0: 1.12, z1: 1.05 });
  p.luces(g, t, 380, 1);
  k.luzCalida(g, 540, 1000, 1000, 0.8);
  k.abrazoLado(g, t, p.EL, p.ESPOSA, 470, 1830, 1.05, { juntos: 1, caraA: "feliz", caraB: "paz", luz: 1 });
  Q(g, t, p.HIJA, 780, 1840, 0.9, { cara: "feliz", pose: "se abraza", giro: -0.4, luz: 1, semilla: 34 });
  k.palabraAnimada(g, "AMÉN", 540, 700, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
