import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «¡Tendrían que huir para salvar la vida del Niño Jesús!» Barrido: de noche y a toda prisa, José guía al burrito y María abraza al Niño; corren por el desierto mientras detrás el horizonte arde en rojo; la luz del Niño los protege.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "barrido";
const T0 = f(13).inicio, Tfin = v.duracion;
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#2a1a3a", b: "#0a0610", n: 110 });
  const rojo = g.createLinearGradient(0, 1100, 0, 1500); rojo.addColorStop(0, "rgba(200,40,40,0)"); rojo.addColorStop(1, `rgba(220,60,40,${0.5 + 0.1 * Math.sin(t * 5)})`); g.fillStyle = rojo; g.fillRect(560, 1100, 520, 400);
  p.dunas(g, t, -t * 1.4);
  const pa = t * 6, x = mz(760, 480, u(t));
  k.brillo(g, x - 100, 1450, 500, "255,236,180", 0.5 + 0.2 * ap(t, f(13).t("salvar"), f(13).t("jesus")));
  k.objeto(g, "burro", x - 300, 1800 - Math.abs(Math.sin(pa)) * 10, 1.4);
  p.fig(g, t, p.MARIA, x, 1820, 0.9, { cara: "preocupada", pose: "sostiene", bebe: { cara: "paz" }, giro: -0.4, paso: pa + 1 });
  p.fig(g, t, p.JOSE, x - 200, 1830, 0.95, { cara: "preocupada", pose: "con bastón", baston: true, giro: -0.4, paso: pa });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
