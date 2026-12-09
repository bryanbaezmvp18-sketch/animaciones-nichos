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
// «…recuérdale que aún puede comenzar de nuevo.» Barrido al campo de flores al amanecer: ella sale a caminar, sonriendo; el
// sol se levanta.
export const desde = (vv) => vv.frase(12).t("recuerdale");
export const entrada = "barrido";
const T0 = f(12).t("recuerdale"), Tcom = f(12).t("comenzar"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  const u = su(tr(t, T0, Tcom + 0.3));
  k.rayosLuz(g, t, 540, 700, 0, 900, 1600, 0.6 * u);
  k.figura(g, 540, mz(1840, 1790, u), { tipo: "joven-chica", cara: k.expresion("esperanza", "feliz", u), pose: k.poseFrente("abajo", "brazos abiertos", su(tr(t, Tcom - 0.2, Tcom + 0.5))), paso: (t - T0) * 3 * (1 - su(tr(t, Tcom, Tcom + 0.5))), t, esc: mz(1.05, 0.95, u), luz: u, semilla: 32 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
