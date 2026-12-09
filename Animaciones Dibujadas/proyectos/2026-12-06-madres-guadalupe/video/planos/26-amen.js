import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Amén.» Zoom: la Virgen, al centro con su resplandor; las madres oran a sus pies y aparece «AMÉN» en letras de luz.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "zoom";
const T0 = f(12).inicio, Tfin = T0 + 3;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.12, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "cielo-nubes", t, T0, Tfin, {});
    p.virgen(g, t, 540, 1450, 0.8, {});
    M.MADRES.forEach((P, i) => { const x = 140 + i * 200; Q(g, t, P, x, 1740, 0.6, { cara: "ora", pose: "orando", postura: "arrodillada", giro: (540 - x) / 1100, luz: 0.6, semilla: 40 + i }); });
  });
  { const vg = g.createLinearGradient(0, 0, 0, 700); vg.addColorStop(0, "rgba(40,20,30,0.45)"); vg.addColorStop(1, "rgba(40,20,30,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 700); }
  p.lluviaRosas(g, t, 1, 18, 5);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
