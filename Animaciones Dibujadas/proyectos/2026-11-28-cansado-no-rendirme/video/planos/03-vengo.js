import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => { p.oscuro(g, "#1c1a2a", "#05050a"); };
const luzArriba = (g, t, a) => { k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * a); k.luzCalida(g, 540, 600, 900, 0.8 * a); };
// «Hoy vengo ante ti con el corazón lleno de preocupaciones» Barrido: arrodillado junto a la cama, ora; las preocupaciones
// lo rodean en nubes.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tpre = f(2).t("preocupaciones"), Tfin = f(2).t("y");
export function dibuja(g, t) {
  noche(g);
  luzArriba(g, t, 0.4);
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const s = p.el(g, t, 540, 1780, 1.25, { postura: "arrodillada", cara: "ora", pose: "orando", semilla: 4 });
    p.pensamientos(g, t, s.cabeza[0], s.cabeza[1] - 40, tr(t, Tpre - 0.4, Tfin + 0.3), ["dinero", "casa", "reloj", "corazon", "pregunta"], { radio: 380 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
