import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Donde haya dificultades, encuentre sabiduría para seguir adelante.» Barrido hacia abajo: los papeles vuelan sobre su mesa; abre su Biblia, entra la luz y se levanta con calma.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido-abajo";
const T0 = f(6).inicio, Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "oficina-dia", t, T0, Tfin, { z0: 1.04, z1: 1.1, oscuro: 0.15 });
  const l = ap(t, f(6).t("sabiduria") - 0.2, f(6).t("sabiduria") + 0.4), vuela = tr(t, T0, f(6).t("encuentre"));
  k.rayosLuz(g, t, 540, -100, 0, 500, 1600, 0.7 * l);
  const s = p.mami(g, t, 540, 1800, 1.1, { cara: k.expresion("preocupada", "paz", l), pose: "lee biblia", semilla: 11 });
  k.objeto(g, "biblia", (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2, 1.2, { al: ap(t, f(6).t("dificultades"), f(6).t("encuentre")) });
  k.brillo(g, s.pecho[0], s.pecho[1], 300, "255,226,170", 0.6 * l);
  for (let i = 0; i < 6; i++) { const a = i * 1.1, r = 260 + i * 30; k.objeto(g, "carta", s.pecho[0] + Math.cos(t * 2 + a) * r, s.pecho[1] - 200 + Math.sin(t * 2 + a) * r * 0.6 - l * 900, 0.7, { rot: t + i, al: 1 - l }); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
