import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «No necesitas tenerlo todo para ser feliz.» Barrido: en un campo, su hijo corre feliz con un simple globo; ella ríe detrás.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "campo-trigo", t, T0, Tfin, { z0: 1.06, z1: 1.12 });
  p.dorado(g, 0.2);
  const x = mz(380, 640, u(t));
  const s = p.quien(g, t, p.NINO, x, 1840, 0.95, { cara: "ríe", pose: { izq: [-122, 272], der: [150, -170] }, paso: t * 7, semilla: 18 });
  g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 3; g.beginPath(); g.moveTo(s.manoDer[0], s.manoDer[1]); g.quadraticCurveTo(s.manoDer[0] + 40, s.manoDer[1] - 150, s.manoDer[0] + 60, s.manoDer[1] - 280); g.stroke();
  k.objeto(g, "globo", s.manoDer[0] + 60, s.manoDer[1] - 360 + Math.sin(t * 3) * 10, 1.2);
  p.mami(g, t, x - 280, 1800, 0.9, { cara: "ríe", pose: "manos al pecho", paso: t * 6, semilla: 181 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
