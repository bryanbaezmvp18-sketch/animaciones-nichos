import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «…establece límites» Barrido: levanta la mano y se alza una valla de luz entre ella y la sombra de la amiga.
export const desde = (vv) => vv.frase(10).t("establece");
export const entrada = "barrido";
const T0 = f(10).t("establece"), Tlim = f(10).t("limites"), Tfin = f(10).t("sigue");
export function dibuja(g, t) {
  p.oscuro(g, "#1c1a24", "#06060a");
  zoomEn(g, 540, 1350, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    g.save(); g.globalAlpha = 0.85; p.amiga(g, t, 820, 1780, 1.05, { ropa: p.SOMBRA_R, cara: { cierra: 1 }, giro: -0.3, semilla: 3 }); g.restore();
    p.ellaPie(g, t, 300, 1800, 1.15, { cara: { enojo: 0.4, sonrisa: 0 }, pose: k.poseFrente("abajo", "mano extendida", su(tr(t, T0, Tlim))), giro: 0.45, luz: 0.5, semilla: 2 });
    p.valla(g, t, 560, 600, 1800, 520, tr(t, Tlim - 0.3, Tfin));
    g.save(); g.translate(0, 0); p.valla(g, t, 530, 640, 1800, 520, tr(t, Tlim - 0.2, Tfin + 0.2)); g.restore();
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
