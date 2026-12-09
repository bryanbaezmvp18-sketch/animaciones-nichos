import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Danos hoy nuestro pan de cada día.» Fundido: en la cocina de día, ella pone en la mesa una canasta de pan recién hecho, que humea.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "fundido";
const T0 = f(3).inicio, Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  const s = p.ella(g, t, 400, 1760, 1.05, { cara: "sonrie", pose: "sostiene", semilla: 4 });
  g.fillStyle = "#8a5a32"; g.fillRect(-100, 1520, 1280, 40); g.fillStyle = "#5a3a22"; g.fillRect(-100, 1560, 1280, 400);
  const baja = su(tr(t, T0, f(3).t("pan")));
  k.objeto(g, "canasta", mz(s.manoDer[0], 700, baja), mz(s.manoDer[1], 1450, baja), 1.5);
  k.objeto(g, "pan", mz(s.manoDer[0], 700, baja), mz(s.manoDer[1], 1450, baja) - 40, 1.3);
  for (let i = 0; i < 3; i++) { const v_ = (t * 0.6 + i / 3) % 1; g.strokeStyle = `rgba(255,255,255,${0.4 * Math.sin(Math.PI * v_) * baja})`; g.lineWidth = 6; g.beginPath(); g.moveTo(660 + i * 40, 1380 - v_ * 160); g.quadraticCurveTo(680 + i * 40, 1340 - v_ * 160, 660 + i * 40, 1300 - v_ * 160); g.stroke(); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
