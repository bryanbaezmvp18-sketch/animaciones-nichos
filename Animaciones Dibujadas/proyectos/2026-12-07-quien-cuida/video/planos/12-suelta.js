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
// «Recuérdale que no tiene que ser fuerte…» Fundido: carga una pila de cajas (Trabajo, Casa, Todos)… las suelta y respira.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "fundido";
const T0 = f(5).inicio, Tfue = f(5).t("fuerte"), Tfin = f(5).t("todos");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2236", "#0a0810");
  k.luzCalida(g, 540, 1500, 900, 0.4);
  const suelta = su(tr(t, Tfue - 0.6, Tfue + 0.1));
  const s = p.ella(g, t, 540, 1840, 1.05, { cara: k.expresion("cansada", "paz", suelta), pose: k.poseFrente("carga", "abajo", suelta), inclina: mz(0.1, 0, suelta), semilla: 19 });
  const [mx, my] = medio(s);
  p.cajas(g, mz(mx, 540, suelta), mz(my, 1850, suelta * suelta), 1.0, 1, suelta);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
