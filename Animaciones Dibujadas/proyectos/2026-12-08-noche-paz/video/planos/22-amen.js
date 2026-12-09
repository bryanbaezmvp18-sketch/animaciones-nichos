import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «En el nombre de Jesús, amén.» Destello: de rodillas junto a la cama, con la vela encendida, ora con los ojos cerrados; AMÉN de luz. (El cuarto de noche enlaza con el principio.)
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "destello";
const T0 = f(13).inicio, Tfin = v.duracion;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.08, 1.0, u(t)), () => {
    p.cuartoNoche(g, t, { lampara: 0.4 });
    m.vela(g, t, 880, 1360, 1.5, 1, 1);
    p.el(g, t, 430, 1700, 1.15, { postura: "arrodillada", cara: "ora", pose: "orando", giro: 0.3, semilla: 22 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 1100, t, f(13).t("amen") - 0.02, { tam: 150 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
