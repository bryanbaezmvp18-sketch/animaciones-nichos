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
// «Cuando sienta miedo, dame valentía.» Barrido: una sombra enorme de miedo detrás de él; en «valentía» se planta firme y
// la sombra se deshace.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tmie = f(8).t("miedo"), Tval = f(8).t("valentia"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c1a24", "#05050a");
  const v_ = su(tr(t, Tval - 0.3, Tval + 0.3));
  k.luzCalida(g, 540, 1100, 800, 0.2 + 0.6 * v_);
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    g.save(); g.globalAlpha = 0.85 * (1 - v_); k.figura(g, 640, 1800, { tipo: "hombre", ropa: p.SOMBRA, cara: { cierra: 1 }, t, esc: 1.8 * (1 - 0.3 * v_), sombra: false }); g.restore();
    p.el(g, t, 480, 1800, 1.1, { cara: k.expresion("preocupada", { enojo: 0.4, sonrisa: 0.1 }, v_), pose: k.poseFrente("se abraza", "en la cintura", v_), luz: v_, giro: 0.2, semilla: 16 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
