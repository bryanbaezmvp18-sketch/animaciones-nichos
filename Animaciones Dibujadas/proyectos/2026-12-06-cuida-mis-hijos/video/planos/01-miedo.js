import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «El miedo más grande de muchas madres» Desde el fotograma 0, la cámara se acerca a la madre en la sala: mira por la
// ventana, preocupada, con la mano al pecho.
export const desde = () => 0;
export const entrada = "corte";
const Tfin = f(1).t("no");
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1200, mz(1.0, 1.18, k.entra(tr(t, 0, Tfin))), () => {
    p.fondo(g, "sala-dia", t, 0, Tfin, {});
    Q(g, t, M.MADRE, 540, 1880, 1.15, { cara: k.secuencia(t, [[0.2, "neutra"], [1.2, "preocupada"]], k.expresion), pose: "mano al pecho", semilla: 21 });
  });
  p.nubesPreocupacion(g, t, 540, 720, su(tr(t, 0.6, 1.6)), ["Miedo"]);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
