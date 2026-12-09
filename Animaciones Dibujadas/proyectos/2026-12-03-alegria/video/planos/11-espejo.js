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
// «A veces extraño aquella versión de mí que se reía por cualquier cosa,» Destello: se mira al espejo… y el reflejo es el niño
// que fue, riendo.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "destello";
const T0 = f(5).inicio, Tver = f(5).t("version"), Tfin = f(5).t("disfrutaba") - 0.08;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.4, z0: 1.12, z1: 1.18 });
  const u = su(tr(t, Tver - 0.3, Tver + 0.4));
  p.espejo(g, t, 600, 980, 520, 900, (gg) => {
    dos(gg, u, () => p.el(gg, t, 600, 1480, 0.95, { cara: "triste", pose: "abajo", semilla: 12 }), () => p.nino(gg, t, 600, 1480, 1.0, { cara: "ríe", pose: "brazos abiertos", semilla: 13 }));
    k.brillo(gg, 600, 1100, 400, "255,226,170", 0.4 * u);
  });
  p.elCara(g, t, 270, 1700, 1.4, { cara: k.expresion("triste", "esperanza", u), pose: "mano al pecho", giro: -0.6, semilla: 12 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
