import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto, medidas } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «…solo porque todavía no ves resultados.» Barrido a la ventana: afuera sigue oscuro.
const f9 = v.frase(9), Tves = f9.t("ves"), Tfin = v.frase(10).inicio;
export const desde = "ves";
export const entrada = "barrido";
const cam = (t) => { const u = su(tr(t, Tves, Tfin)); return { x: mz(780, 800, u), y: mz(930, 900, u), z: mz(1.55, 1.7, u) }; };
export function dibuja(g, t) {
  const c = cam(t);
  escenaCuarto(g, t, c, { P: k.postura("orando arriba"), reloj: 6, largo: 0.28, oscuro: 0.2 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
