import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Esta Navidad, mientras algunos preparan regalos» Desde el fotograma 0 la cámara entra a la sala: una familia envuelve
// regalos junto al árbol encendido.
export const desde = () => 0;
export const entrada = "corte";
const Tfin = f(1).t("regalos") - 0.1;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.0, 1.2, k.entra(tr(t, 0, 1.0))), () => {
    p.fondo(g, "sala-atardecer", t, 0, Tfin, {});
    p.luces(g, t, 600, 1);
    p.arbol(g, t, 820, 1680, 0.85, 1);
    Q(g, t, p.MAMI, 300, 1860, 1.0, { cara: "feliz", pose: "sostiene", giro: 0.4, semilla: 5 });
    p.regalo(g, 330, 1500, 1.4, Math.sin(t * 3) * 0.05);
    p.regalo(g, 700, 1820, 1.2, 0.1); p.regalo(g, 940, 1830, 1.0, -0.1);
  });
  p.nieve(g, t, 0.5, 40);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
