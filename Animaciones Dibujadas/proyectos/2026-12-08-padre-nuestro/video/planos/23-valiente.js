import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Porque con fe en Dios, un corazón valiente y la voluntad de seguir adelante,» Fundido: en la cima, al sol, ella abraza su Biblia; su corazón brilla y camina hacia adelante.
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "fundido";
const T0 = f(14).inicio, Tfin = f(14).t("tu");
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.2, z1: 1.0, y0: 1060, y1: 940 });
  k.rayosLuz(g, t, 540, -100, 0, 700, 1700, 0.5 + 0.3 * Math.sin(t * 1.5));
  const an = tr(t, f(14).t("seguir") - 0.3, Tfin);
  const s = p.ella(g, t, 540, 1820 - 120 * an, 1.15 - 0.2 * an, { paso: an > 0 ? t * 5 : null, cara: k.expresion("paz", "feliz", su(tr(t, f(14).t("valiente"), f(14).t("seguir")))), pose: "lee biblia", semilla: 23 });
  const c = su(tr(t, f(14).t("corazon") - 0.2, f(14).t("valiente") + 0.2));
  p.corazonLuz(g, s.pecho[0] + 50, s.pecho[1] - 40, 60 * c, { al: c });
  k.objeto(g, "biblia", (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2, 1.1, { al: su(tr(t, T0, f(14).t("fe"))) });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
