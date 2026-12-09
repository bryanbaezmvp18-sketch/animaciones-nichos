import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Tiempo después, María y José viajaron hasta Belén,» Barrido: al atardecer, José camina llevando al burrito con María por las dunas; las capas del desierto pasan a distintas velocidades y a lo lejos aparece Belén.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tfin = f(3).t("pero");
export function dibuja(g, t) {
  const sk = g.createLinearGradient(0, 0, 0, 1300); sk.addColorStop(0, "#3a2a5a"); sk.addColorStop(1, "#f6a060"); g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 800, 1000, 500, "255,214,150", 0.7);
  const off = t * 0.6;
  p.dunas(g, t, off);
  const bel = ap(t, f(3).t("hasta"), f(3).t("belen"));
  g.save(); g.globalAlpha = bel; g.fillStyle = "#4a2a3a"; for (let i = 0; i < 6; i++) g.fillRect(820 + i * 36, 1040 - (i % 3) * 30, 30, 60 + (i % 3) * 30); g.restore();
  p.estrellaBelen(g, t, 900, 760, 26, bel);
  const pa = t * 4;
  k.objeto(g, "burro", 220, 1790 - Math.abs(Math.sin(pa)) * 8, 1.5);
  p.fig(g, t, p.MARIA, 520, 1800, 0.9, { cara: "paz", pose: "manos al pecho", giro: 0.4, paso: pa + 1 });
  p.fig(g, t, p.JOSE, 760, 1800, 0.95, { cara: "paz", pose: "con bastón", baston: true, giro: 0.4, paso: pa });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
