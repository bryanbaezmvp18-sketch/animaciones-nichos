import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…que olvidas vivir el presente.» Barrido a la sala de día: ella mira el celular, cansada; detrás, en el sol, su hija
// la saluda y se ríe, y ella no la ve.
export const desde = (vv) => vv.frase(3).t("olvidas");
export const entrada = "barrido";
const T0 = f(3).t("olvidas"), Tpre = f(3).t("presente"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  const c = { x: mz(520, 560, su(tr(t, T0, Tfin))), y: 1180, z: mz(1.0, 1.08, su(tr(t, T0, Tfin))) };
  p.salaDia(g, t, c, 0.6 + 0.4 * su(tr(t, Tpre - 0.2, Tpre + 0.5)));
  p.conCam(g, c, (g) => {
    k.figura(g, 790, 1660, { tipo: "nina", cara: "ríe", pose: k.poseFrente("abajo", "saluda", 0.5 + 0.5 * Math.sin(t * 9)), giro: -0.3, t, esc: 0.95, habla: 0.5, semilla: 5 });
    const s = k.figura(g, 320, 1650, { ...p.ELLA, postura: "sentada", silla: false, cara: "cansada", pose: { izq: [-40, 160], der: [40, 160] }, giro: 0.25, t, esc: 1.0, semilla: 2 });
    p.celular(g, (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2 - 40, 0.9);
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5, bokeh: 0.3 });
}
