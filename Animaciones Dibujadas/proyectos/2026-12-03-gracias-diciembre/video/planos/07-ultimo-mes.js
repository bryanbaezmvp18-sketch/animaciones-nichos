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
// «Gracias por permitirme llegar al último mes de este año.» Barrido: vuelan las hojas de todo el año y queda la última:
// DICIEMBRE.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tult = f(3).t("ultimo"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  k.luzCalida(g, 540, 1100, 900, 0.6);
  const u = su(tr(t, Tult - 0.2, Tult + 0.5));
  zoomEn(g, 540, 1100, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => p.calendario(g, t, 540, 1100, 1.4, { mes: "DICIEMBRE", al: u, brillo: u }));
  p.hojasCalendario(g, t, tr(t, T0, Tult + 0.3));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
