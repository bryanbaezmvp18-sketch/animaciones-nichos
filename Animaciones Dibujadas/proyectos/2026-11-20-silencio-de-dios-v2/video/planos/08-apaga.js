import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto, medidas } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «…de mí?». Pero escucha esto… El silencio…» Corte a la vela en «mí»: la llama se apaga; un hilo de humo sube en la
// oscuridad. La cámara se aleja hasta verla pequeña, a oscuras; «SILENCIO» aparece, tenue, letra a letra.
const f3 = v.frase(3), Tmi = f3.t("mi"), Tesc = v.frase(4).t("escucha"), Tsil = v.frase(5).t("silencio"), Tfin = v.frase(5).t("dios");
export const desde = "mi";
export const apaga = Tmi + 0.12;
const cam = (t) => { const u = su(tr(t, Tmi, Tesc + 0.3)), w = su(tr(t, Tesc + 0.3, Tsil + 0.2)); return { x: mz(mz(700, 650, u), 520, w), y: mz(mz(1060, 980, u), 1150, w), z: mz(mz(3.2, 2.6, u), 1.1, w) }; };
export function dibuja(g, t) {
  const c = cam(t);
  escenaCuarto(g, t, c, { P: k.postura("orando arriba"), reloj: 6, largo: 0.28, llama: 1 - su(tr(t, Tmi - 0.05, apaga)), oscuro: 0.88 * su(tr(t, Tmi, apaga + 0.3)), humo: apaga });
  k.palabraAnimada(g, "SILENCIO", 540, 1520, t, Tsil - 0.05, { tam: 120, color: "205,195,185", brillo: false, sale: Tfin - 0.45 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35, aire: 0.5, bokeh: 0.3 });
}
