import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «Porque a veces estamos tan preocupados por lo que no tenemos,» Barrido: preocupado, con la cabeza en las manos; giran a
// su alrededor las cosas que no tiene.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tfin = f(2).t("que");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.5, z0: 1.1, z1: 1.16 });
  p.elCara(g, t, 540, 1150, 1.7, { cara: "preocupada", pose: "cara en las manos", semilla: 2 });
  p.nubesPreocupacion(g, t, 540, 1050, su(tr(t, T0, T0 + 0.4)), ["Dinero", "Regalos", "Cosas", "Más"]);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
