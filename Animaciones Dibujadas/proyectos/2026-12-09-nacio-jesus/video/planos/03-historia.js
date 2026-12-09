import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…uno de los acontecimientos más extraordinarios de la historia cristiana!» Fundido: un libro antiguo se abre, sus hojas pasan volando y de él sale la luz de la estrella.
export const desde = (vv) => vv.frase(1).t("acontecimientos") - 0.1;
export const entrada = "fundido";
const T0 = f(1).t("acontecimientos") - 0.1, Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3040", "#120a10");
  const ps = tr(t, T0 + 0.2, f(1).t("historia"));
  const hoja = (ps * 6) % 1;
  p.zoomEn(g, 540, 1250, mz(1.0, 1.1, u(t)), () => p.libroAbierto(g, t, 540, 1300, 1.05, ps < 0.999 ? hoja : 0, ap(t, f(1).t("extraordinarios"), f(1).t("cristiana"))));
  p.estrellaBelen(g, t, 540, mz(1300, 800, ap(t, f(1).t("historia"), Tfin)), 50, ap(t, f(1).t("historia"), f(1).t("cristiana")));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
