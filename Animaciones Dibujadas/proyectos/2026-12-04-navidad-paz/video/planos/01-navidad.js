import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «Esta Navidad, hay personas que no desean regalos…» Desde el fotograma 0 la cámara vuela entre la nieve hacia el
// árbol, que enciende sus luces; en «regalos» los regalos de abajo pierden el color.
export const desde = () => 0;
export const entrada = "corte";
const Tre = f(1).t("regalos"), Tfin = f(1).t("solo");
export function dibuja(g, t) {
  const z = mz(1.0, 1.35, k.entra(tr(t, 0, 1.4))) * mz(1, 1.05, tr(t, 1.4, Tfin));
  p.zoomEn(g, 540, 1300, z, () => {
    p.fondo(g, "sala-atardecer", t, 0, Tfin, { oscuro: 0.5, tinte: "60,80,160", tinteAl: 0.25 });
    p.luces(g, t, 620, 1);
    p.arbol(g, t, 540, 1720, 1.6, su(tr(t, 0.2, 1.2)));
    const gris = su(tr(t, Tre, Tre + 0.6));
    g.save(); g.globalAlpha = 1 - 0.6 * gris; p.regalo(g, 300, 1720, 1.6, -0.1); p.regalo(g, 780, 1730, 1.9, 0.08); p.regalo(g, 560, 1780, 1.3, 0); g.restore();
  });
  p.nieve(g, t, 1, 90);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.7 });
}
