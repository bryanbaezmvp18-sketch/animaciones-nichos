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
// «…y aun así, aquí estás.» Barrido al amanecer: de pie en la montaña, abre los brazos; el sol sale detrás.
export const desde = (vv) => vv.frase(1).t("aun") - 0.18;
export const entrada = "barrido";
const T0 = f(1).t("aun") - 0.18, Taqui = f(1).t("aqui"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  const u = su(tr(t, Taqui - 0.4, Taqui + 0.3));
  k.rayosLuz(g, t, 540, 900, 0, 900, 1600, 0.6 * u);
  p.el(g, t, 540, 1830, 1.05, { cara: k.expresion("esperanza", "feliz", u), pose: k.poseFrente("abajo", "brazos abiertos", u), luz: u, semilla: 5 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
