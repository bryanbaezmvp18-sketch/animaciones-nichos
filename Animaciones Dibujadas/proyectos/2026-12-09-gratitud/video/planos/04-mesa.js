import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…por el alimento en mi mesa» Barrido hacia abajo: la mesa con sopa caliente, pan y frutas; ella pone el último plato.
export const desde = (vv) => vv.frase(2).t("el") - 0.1;
export const entrada = "barrido-abajo";
const T0 = f(2).t("el") - 0.1, Tfin = f(2).t("personas") - 0.3;
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.1, z1: 1.16 });
  const s = p.mami(g, t, 300, 1720, 1.0, { cara: "sonrie", pose: "sostiene", giro: 0.3, semilla: 4 });
  p.mesa(g, 1480);
  k.objeto(g, "pan", 560, 1440, 1.2); k.objeto(g, "uvas", 900, 1440, 1.0);
  const b = ap(t, T0, f(2).t("mesa"));
  k.objeto(g, "plato", mz(s.manoDer[0], 730, b), mz(s.manoDer[1], 1460, b), 1.3);
  for (let i = 0; i < 3; i++) { const v_ = (t * 0.6 + i / 3) % 1; g.strokeStyle = `rgba(255,255,255,${0.4 * Math.sin(Math.PI * v_) * b})`; g.lineWidth = 6; g.beginPath(); g.moveTo(700 + i * 30, 1400 - v_ * 150); g.quadraticCurveTo(720 + i * 30, 1360 - v_ * 150, 700 + i * 30, 1320 - v_ * 150); g.stroke(); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
