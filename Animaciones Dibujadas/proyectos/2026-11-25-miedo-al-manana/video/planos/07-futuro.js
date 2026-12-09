import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «A veces piensas tanto en el futuro…» Zoom: mira arriba, preocupada; las nubes de pensamiento se llenan: el reloj, el
// dinero, la casa, el corazón roto, la pregunta.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "zoom";
const T0 = f(3).inicio, Tfut = f(3).t("futuro"), Tfin = f(3).t("olvidas");
export function dibuja(g, t) {
  noche(g, t, { x: 700, y: 900, z: 1.2 });
  g.fillStyle = "rgba(0,0,0,0.4)"; g.fillRect(0, 0, 1080, 1920);
  const s = p.ella(g, t, 540, 1180, 1.8, { cara: k.expresion("preocupada", { triste: 0.6, alza: 0.7, sonrisa: -0.2 }, su(tr(t, T0, T0 + 0.5))), giro: 0.1, semilla: 7 });
  p.pensamientos(g, t, s.cabeza[0], s.cabeza[1] - 60, tr(t, T0 + 0.1, Tfut + 0.6), ["reloj", "dinero", "casa", "corazon", "pregunta"], { radio: 360 });
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
