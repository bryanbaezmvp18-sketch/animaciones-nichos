import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «En el nombre de Jesús, amén.» Zoom: toda la familia y su amigo oran junto al árbol; «AMÉN» en letras de luz.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "zoom";
const T0 = f(13).inicio, Tam = f(13).t("amen"), Tfin = T0 + 3;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.12, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.15 });
    p.luces(g, t, 560, 1);
    p.arbol(g, t, 540, 1520, 0.7, 1);
    [[p.PAPA, 130], [p.MAMI, 320], [p.EL, 540], [p.ESPOSA, 750], [p.HIJA, 940]].forEach(([P, x], i) => Q(g, t, P, x, 1880, P === p.HIJA ? 0.7 : 0.82, { cara: "ora", pose: "orando", luz: 0.6, giro: (540 - x) / 1100, semilla: 40 + i }));
  });
  k.palabraAnimada(g, "AMÉN", 540, 800, t, Tam - 0.05, { tam: 190 });
  p.nieve(g, t, 0.5, 40);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
