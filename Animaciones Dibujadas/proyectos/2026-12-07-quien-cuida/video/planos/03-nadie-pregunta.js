import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «…nadie le pregunta cómo está?» Barrido hacia arriba: su celular se llena de mensajes: todos le piden algo… nadie le pregunta
// «¿cómo estás?».
export const desde = (vv) => vv.frase(1).t("nadie");
export const entrada = "barrido-v";
const T0 = f(1).t("nadie"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1a2030", "#06080e");
  zoomEn(g, 540, 1050, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.chatFavores(g, t, 540, 1080, 1.25, tr(t, T0, Tfin - 0.1)));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
