import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Hay personas que esta noche no están durmiendo en sus casas…» Desde el fotograma 0: el cuarto de la casa, con la cama
// hecha y nadie; el reloj corre y la lámpara sigue encendida.
export const desde = () => 0;
export const entrada = "corte";
const Tfin = f(1).t("sentadas") - 0.3;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1200, mz(1.0, 1.2, k.entra(tr(t, 0, Tfin))), () => {
    p.fondo(g, "dormitorio-dia", t, 0, Tfin, {});
    k.objeto(g, "reloj", 800, 560, 0.85, { t, rapido: 8 });
    k.objeto(g, "lampara", 960, 1760, 0.9, { t });
    k.objeto(g, "foto-marco", 300, 1500, 0.8, { escena: 1 });
  });
  k.particulas(g, t, { tipo: "polvo", n: 30 });
  M.tardeCalida(g, 1);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.3 });
}
