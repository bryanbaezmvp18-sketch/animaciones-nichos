import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «Y si alguna vez he olvidado demostrarles cuánto los quiero,» Barrido a la oficina de noche: trabaja sin parar; el
// celular con «Mamá» se queda sin contestar.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tol = f(8).t("olvidado"), Tfin = f(8).t("dame");
export function dibuja(g, t) {
  const u = su(tr(t, Tol, Tol + 0.8));
  p.zoomEn(g, 760, 1500, mz(1, 1.4, u), () => {
    p.fondo(g, "oficina-noche", t, T0, Tfin, { z0: 1.05, z1: 1.1, oscuro: 0.2 });
    p.el(g, t, 360, 1900, 1.1, { postura: "sentada", silla: false, cara: "cansada", pose: "sostiene", giro: 0.3, semilla: 2 });
    p.escritorio(g, 1560);
    p.laptop(g, t, 380, 1560, 1.1);
    p.celularGrande(g, t, 790, 1470, 0.26, t > Tol + 1.2 ? "perdida" : "llamada", 0, "Mamá");
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
