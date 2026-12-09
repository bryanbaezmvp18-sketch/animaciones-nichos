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
// «Hubo días de lágrimas,» Barrido al primer plano: llora en silencio; le corren las lágrimas.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tfin = f(5).t("noches");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.5, tinte: "90,110,160", tinteAl: 0.3, z0: 1.15, z1: 1.2 });
  zoomEn(g, 540, 900, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.elCara(g, t, 540, 900, 2.1, { cara: "llora", pose: "seca lágrima", semilla: 9 }));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
