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
// «…cuando por dentro me sentía derrotado.» Barrido: sonríe con la máscara, que se agrieta y cae; detrás llora y se deja caer.
export const desde = (vv) => vv.frase(4).t("cuando");
export const entrada = "barrido";
const T0 = f(4).t("cuando"), Tder = f(4).t("derrotado"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.5, tinte: "90,110,160", tinteAl: 0.3, z0: 1.12, z1: 1.18 });
  const gr = su(tr(t, T0 + 0.2, Tder)), cae = su(tr(t, Tder, Tder + 0.5));
  const s = p.elCara(g, t, 540, 960, 1.6, { cara: "llora", pose: k.poseFrente("abajo", "cara en las manos", cae), semilla: 11 });
  p.mascaraRota(g, t, s.cabeza[0], s.cabeza[1] + 10 + cae * 900, s.r / 60 * 0.95, gr, 1 - cae);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
