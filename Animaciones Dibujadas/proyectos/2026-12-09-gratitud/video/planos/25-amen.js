import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «En el nombre de Jesús, amén.» Destello: la familia de rodillas junto a la ventana del amanecer, con las manos juntas; AMÉN.
export const desde = (vv) => vv.frase(15).inicio;
export const entrada = "destello";
const T0 = f(15).inicio, Tfin = v.duracion;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.0, 1.08, u(t)), () => {
    p.ventanaManana(g, t, 1);
    p.quien(g, t, p.ESPOSO, 250, 1760, 0.95, { postura: "arrodillada", cara: "ora", pose: "orando", giro: 0.3, semilla: 251 });
    p.mami(g, t, 470, 1760, 0.95, { postura: "arrodillada", cara: "ora", pose: "orando", giro: 0.2, semilla: 25 });
    p.quien(g, t, p.NINO, 680, 1780, 0.75, { postura: "arrodillada", cara: "ora", pose: "orando", giro: -0.2, semilla: 252 });
    p.quien(g, t, p.NINA, 850, 1780, 0.7, { postura: "arrodillada", cara: "ora", pose: "orando", giro: -0.3, semilla: 253 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 1080, t, f(15).t("amen") - 0.02, { tam: 150 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
