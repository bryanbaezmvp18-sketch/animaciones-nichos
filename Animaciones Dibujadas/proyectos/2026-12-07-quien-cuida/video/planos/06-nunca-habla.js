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
// «…pero nunca habla de los suyos.» Barrido hacia arriba: sola en su cama, quiere decir «Yo también estoy mal»… y el globo se
// desvanece antes de salir.
export const desde = (vv) => vv.frase(2).t("pero");
export const entrada = "barrido-v";
const T0 = f(2).t("pero"), Tsuy = f(2).t("suyos"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.45, z0: 1.12, z1: 1.18 });
  const s = p.ella(g, t, 540, 1800, 1.1, { postura: "sentada", silla: false, cara: k.expresion("triste", "preocupada", su(tr(t, T0, Tsuy))), pose: k.poseFrente("se abraza", "mano al pecho", su(tr(t, Tsuy, Tfin))), semilla: 10 });
  const a = Math.sin(Math.PI * tr(t, T0 + 0.1, Tsuy + 0.3));
  p.globo(g, s.cabeza[0] + 140, s.cabeza[1] - 230, "Yo también estoy mal…", a, { tam: 36 });
  p.frio(g, 0.3);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
