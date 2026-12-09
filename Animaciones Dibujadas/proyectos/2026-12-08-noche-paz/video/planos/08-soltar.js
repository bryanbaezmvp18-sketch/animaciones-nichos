import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…y ayúdame a dejar de pensar en aquello que no puedo cambiar.» Fundido: en la noche estrellada, abre la mano y suelta un globo que sube y se pierde entre las estrellas.
export const desde = (vv) => vv.frase(4).t("y");
export const entrada = "fundido";
const T0 = f(4).t("y"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cielo-estrellado", t, T0, Tfin, { z0: 1.06, z1: 1.0, y0: 900, y1: 1000 });
  p.noche(g, 0.2);
  const suelta = tr(t, f(4).t("dejar"), Tfin), sube = su(suelta);
  const s = p.el(g, t, 430, 1900, 1.1, { cara: k.expresion("triste", "paz", sube), pose: k.poseFrente({ izq: [-122, 272], der: [130, -120] }, { izq: [-122, 272], der: [150, -170] }, su(tr(t, f(4).t("dejar") - 0.3, f(4).t("dejar")))), semilla: 8 });
  const gx = s.manoDer[0] + 40 + sube * 200 + Math.sin(t * 1.5) * 20, gy = s.manoDer[1] - 160 - sube * sube * 1100;
  g.strokeStyle = "rgba(240,240,255,0.7)"; g.lineWidth = 3; g.beginPath(); g.moveTo(gx, gy + 110); g.quadraticCurveTo(gx - 20, gy + 200, sube > 0.05 ? gx + 10 : s.manoDer[0], sube > 0.05 ? gy + 280 : s.manoDer[1]); g.stroke();
  k.objeto(g, "globo", gx, gy, 1.3 * (1 - 0.5 * sube), { al: 1 - su(tr(suelta, 0.85, 1)) });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
