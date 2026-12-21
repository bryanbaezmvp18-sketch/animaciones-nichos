import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as al from "../alegria.js";
import * as vo from "../volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const piedras = (g, x, y, s, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «En el nombre de Jesús, amén.» Zoom a la cruz en la colina al amanecer: ella de rodillas ora con las manos juntas;
// bajan los rayos de luz y «AMÉN» se escribe en letras de luz.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "zoom";
const T0 = f(8).inicio, Tam = f(8).t("amen"), Tfin = v.duracion;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.14, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "cruz-colina", t, T0, Tfin, {});
    k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.5);
    ella(g, t, 540, 1880, 1.1, { postura: "arrodillada", cara: "ora", pose: "orando", luz: 0.6 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 800, t, Tam - 0.05, { tam: 190 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
