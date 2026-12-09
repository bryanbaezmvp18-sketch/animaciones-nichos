import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «En el nombre de Jesús, amén.» Zoom: la casa de noche bajo las estrellas, envuelta en luz; en «Jesús» aparece en el
// cielo una cruz de luz. «AMÉN».
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "zoom";
const T0 = f(10).inicio, Tjes = f(10).t("jesus"), Tamen = f(10).t("amen"), FIN = v.duracion;
const cam = (t) => ({ x: 540, y: mz(1250, 820, su(tr(t, T0, Tjes + 0.5))), z: mz(0.85, 0.62, su(tr(t, T0, Tjes + 0.5))) });
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaCasaFuera(g, t, c, { hora: 2, envuelve: su(tr(t, T0, T0 + 0.8)), cruz: su(tr(t, Tjes - 0.1, Tjes + 0.6)) });
  k.palabraAnimada(g, "AMÉN", 540, 1600, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6 });
}
