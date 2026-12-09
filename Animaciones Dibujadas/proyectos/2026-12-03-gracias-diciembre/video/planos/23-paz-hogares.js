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
// «Que diciembre llegue con paz a nuestros hogares» Barrido: la sala con luces de Navidad que se encienden; la familia
// sentada junta en paz.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tpaz = f(10).t("paz"), Tfin = f(10).t("gratitud");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.3, z0: 1.08, z1: 1.14 });
  p.luces(g, t, 420, su(tr(t, T0, T0 + 0.6)));
  const u = su(tr(t, Tpaz - 0.3, Tpaz + 0.4));
  k.luzCalida(g, 540, 1400, 800, 0.6 * u);
  p.el(g, t, 320, 1800, 0.95, { postura: "sentada", silla: false, cara: "paz", pose: "manos al pecho", giro: 0.3, semilla: 24 });
  Q(g, t, p.HIJA, 540, 1800, 0.85, { postura: "sentada", silla: false, cara: "feliz", pose: "manos al pecho", semilla: 25 });
  Q(g, t, p.ESPOSA, 760, 1800, 0.92, { postura: "sentada", silla: false, cara: "paz", pose: "manos al pecho", giro: -0.3, semilla: 26 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
