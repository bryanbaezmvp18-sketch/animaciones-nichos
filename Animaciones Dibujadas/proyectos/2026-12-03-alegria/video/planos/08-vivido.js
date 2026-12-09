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
// «…cuántas cosas he vivido» Barrido: caen fotos de lo vivido: el hospital, la lluvia, la parada de autobús, la oficina de
// noche.
export const desde = (vv) => vv.frase(4).t("cuantas");
export const entrada = "barrido";
const T0 = f(4).t("cuantas"), Tfin = f(4).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a20", "#100a08");
  k.luzCalida(g, 540, 1100, 900, 0.5);
  zoomEn(g, 540, 1100, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    [["hospital-pasillo", 320, 760, -0.14], ["calle-noche-lluvia", 770, 900, 0.1], ["parada-autobus", 330, 1330, 0.08], ["oficina-noche", 760, 1420, -0.1]].forEach(([n, x, y, r], i) => { const a = su(tr(t, T0 + i * 0.3, T0 + i * 0.3 + 0.35)); p.foto(g, t, x, y - (1 - a) * 300, 1.25, n, r, a); });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.6 });
}
