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
// «…pero todavía tengo motivos para agradecer.» Barrido: sonríe y a su alrededor aparecen sus motivos: Familia, Salud, Vida,
// Fe, un techo.
export const desde = (vv) => vv.frase(11).t("pero");
export const entrada = "barrido";
const T0 = f(11).t("pero"), Tmot = f(11).t("motivos"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { oscuro: 0.15, z0: 1.05, z1: 1.12, y0: 1050, y1: 1050 });
  const u = su(tr(t, T0, Tmot));
  p.el(g, t, 540, 1850, 1.05, { cara: k.expresion("esperanza", "ríe", u), pose: k.poseFrente("mano al pecho", "brazos abiertos", u), luz: u, semilla: 31 });
  [["Familia", 260, 760], ["Salud", 800, 700], ["Vida", 220, 1060], ["Fe", 860, 1010], ["Un techo", 540, 560]].forEach(([w, x, y], i) => p.motivo(g, w, x, y + Math.sin(t * 2 + i) * 10, su(tr(t, Tmot - 0.6 + i * 0.22, Tmot - 0.3 + i * 0.22))));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
