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
// «…pero cuando su mundo se derrumba,» Fundido: en su cuarto, de noche, el suelo y las paredes se agrietan y caen pedazos;
// ella cae de rodillas.
export const desde = (vv) => vv.frase(1).t("pero");
export const entrada = "fundido";
const T0 = f(1).t("pero"), Tder = f(1).t("derrumba"), Tfin = f(1).t("nadie");
export function dibuja(g, t) {
  const u = su(tr(t, T0 + 0.2, Tder + 0.5)), tiembla = Math.sin(t * 50) * 8 * tr(t, Tder - 0.3, Tfin) * (1 - tr(t, Tder + 0.4, Tfin));
  g.save(); g.translate(tiembla, tiembla * 0.6);
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.35, z0: 1.06, z1: 1.12 });
  p.grietas(g, t, u, 540, 1500);
  p.ella(g, t, 540, 1840, 1.1, { postura: "arrodillada", cara: k.expresion("preocupada", "llora", u), pose: k.poseFrente("se abraza", "cara en las manos", u), semilla: 5 });
  g.restore();
  p.frio(g, 0.3);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
