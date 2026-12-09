import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «¿Y si esta Navidad dejaras de pensar en los regalos que te faltan» Desde el fotograma 0 la cámara entra deprisa a la
// sala: él, frente a un árbol sin regalos, piensa en regalos que flotan en burbujas alrededor de su cabeza.
export const desde = () => 0;
export const entrada = "corte";
const Tre = f(1).t("regalos"), Tfin = f(1).t("comenzaras") - 0.3;
export function dibuja(g, t) {
  const z = mz(1.0, 1.3, k.entra(tr(t, 0, 1.2)));
  p.zoomEn(g, 540, 1300, z, () => {
    p.fondo(g, "sala-atardecer", t, 0, Tfin, { oscuro: 0.4, tinte: "60,80,160", tinteAl: 0.2 });
    p.luces(g, t, 600, 1);
    p.arbol(g, t, 820, 1700, 0.9, su(tr(t, 0.1, 0.9)));
    p.el(g, t, 400, 1860, 1.1, { cara: "preocupada", pose: "en la cintura", giro: 0.3, semilla: 2 });
  });
  [[200, 820], [560, 700], [860, 860]].forEach(([x, y], i) => burbuja(g, x, y + Math.sin(t * 2 + i) * 12, 110, su(tr(t, Tre - 0.4 + i * 0.2, Tre + i * 0.2)), () => p.regalo(g, x, y + 30, 1.0, 0)));
  p.nieve(g, t, 0.6, 50);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
