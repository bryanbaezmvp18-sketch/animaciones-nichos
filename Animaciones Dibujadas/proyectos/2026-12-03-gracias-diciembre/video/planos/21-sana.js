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
// «…sana lo que todavía duele, renueva mi esperanza» Barrido: una vasija rota (su corazón herido) se une con oro… y en
// «renueva» le brotan flores.
export const desde = (vv) => vv.frase(9).t("sana");
export const entrada = "barrido";
const T0 = f(9).t("sana"), Tren = f(9).t("renueva"), Tfin = f(9).t("bendice");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  k.luzCalida(g, 540, 1100, 900, 0.5 + 0.4 * su(tr(t, Tren, Tfin)));
  k.rayosLuz(g, t, 540, -200, 0, 600, 1600, 0.5 * su(tr(t, T0, Tren)));
  zoomEn(g, 540, 1150, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => p.vasija(g, t, 540, 1250, 1.6, { rompe: 1, une: su(tr(t, T0 + 0.1, Tren - 0.2)), flores: su(tr(t, Tren, Tfin)) }));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
