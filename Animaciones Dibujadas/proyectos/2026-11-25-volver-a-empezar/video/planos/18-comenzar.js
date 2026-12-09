import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «No tengas miedo de comenzar de nuevo.» Barrido: una puerta se abre llena de luz; ella le extiende la mano, decidida.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tcom = f(10).t("comenzar"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: 1260, z: mz(1.15, 1.3, su(tr(t, T0, Tfin))) };
  p.amanecer(g, t, c, 0.7);
  const ab = su(tr(t, T0 + 0.2, Tcom + 0.3));
  p.conCam(g, c, (g) => {
    pu.puerta(g, 650, 1660, 300, 620, { abre: ab, luz: 0.6 + 0.4 * ab, t });
    k.brillo(g, 650, 1350, 600, "255,214,150", 0.7 * ab);
    k.figura(g, 330, 1700, { ...p.ELLA, cara: k.expresion("preocupada", "esperanza", ab), pose: k.poseFrente("abajo", "mano extendida", su(tr(t, Tcom - 0.2, Tfin))), giro: 0.5, t, esc: 0.95, luz: ab, semilla: 18 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4 });
}
