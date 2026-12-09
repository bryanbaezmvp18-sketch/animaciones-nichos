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
// «Pero, Dios mío, a pesar de todo,» Destello: bajo la lluvia, levanta la cara al cielo y un rayo de luz rompe las nubes.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tpes = f(7).t("pesar"), Tfin = f(7).t("aqui");
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { oscuro: 0.3, z0: 1.12, z1: 1.18 });
  const u = su(tr(t, Tpes - 0.4, Tfin));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * u);
  p.el(g, t, 540, 1830, 1.08, { cara: k.expresion("triste", "ora arriba", u), pose: k.poseFrente("se abraza", "manos al pecho", u), luz: u, semilla: 15 });
  p.lluvia(g, t, 1 - 0.8 * u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
