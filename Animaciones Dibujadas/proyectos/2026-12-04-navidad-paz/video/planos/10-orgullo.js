import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «esos abrazos que el orgullo nos ha impedido dar.» Barrido: él y su hermano empiezan a abrir los brazos… y en
// «orgullo» se cruzan de brazos y se dan la vuelta.
export const desde = (vv) => vv.frase(4).t("esos");
export const entrada = "barrido";
const T0 = f(4).t("esos"), Tor = f(4).t("orgullo"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.35, z0: 1.05, z1: 1.12 });
  p.arbol(g, t, 540, 1550, 0.7, 0.5);
  const a = su(tr(t, T0, Tor - 0.1)), o = su(tr(t, Tor - 0.1, Tor + 0.5));
  const pose = k.poseFrente(k.poseFrente("abajo", "brazos abiertos", a), "en la cintura", o);
  p.el(g, t, 280, 1860, 1.05, { cara: k.expresion("triste", "enojada", o), pose, giro: mz(0.5, -0.6, o), semilla: 2 });
  Q(g, t, p.HERMANO, 800, 1860, 1.05, { cara: k.expresion("triste", "enojada", o), pose, giro: mz(-0.5, 0.6, o), semilla: 24 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
