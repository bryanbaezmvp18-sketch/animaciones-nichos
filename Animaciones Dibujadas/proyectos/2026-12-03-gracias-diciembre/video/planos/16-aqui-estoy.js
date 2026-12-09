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
// «…aquí estoy… y eso también es una bendición.» Barrido: en la cima de la montaña al amanecer, levanta las manos al cielo.
export const desde = (vv) => vv.frase(7).t("aqui");
export const entrada = "barrido";
const T0 = f(7).t("aqui"), Tben = f(7).t("bendicion"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.05, z1: 1.12, y0: 1050, y1: 1000 });
  const u = su(tr(t, T0, Tben));
  k.rayosLuz(g, t, 540, 800, 0, 1000, 1700, 0.5 + 0.3 * u);
  p.el(g, t, 540, 1830, 1.0, { cara: k.expresion("paz", "feliz", u), pose: k.poseFrente("mano al pecho", "manos al cielo", u), luz: u, semilla: 16 });
  p.corazonesSuben(g, t, 540, 1200, tr(t, Tben - 0.2, Tfin + 0.3));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
