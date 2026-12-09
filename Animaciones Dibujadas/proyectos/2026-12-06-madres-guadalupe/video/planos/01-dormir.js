import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Hay madres que esta noche no pueden dormir…» Desde el fotograma 0: el cuarto con la lámpara encendida, la madre
// sentada en la cama con los ojos abiertos; el reloj de la pared corre.
export const desde = () => 0;
export const entrada = "corte";
const Tfin = f(1).t("porque");
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.0, 1.15, k.entra(tr(t, 0, Tfin))), () => {
    p.fondo(g, "dormitorio-dia", t, 0, Tfin, {});
    k.objeto(g, "reloj", 800, 560, 0.85, { t, rapido: 8 });
    k.objeto(g, "lampara", 960, 1700, 0.9, { t });
    Q(g, t, M.MADRE, 520, 1840, 1.0, { cara: k.secuencia(t, [[0.3, "neutra"], [1.6, "preocupada"]], k.expresion), pose: "manos al pecho", semilla: 21 });
  });
  M.tardeCalida(g, 1);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.3 });
}
