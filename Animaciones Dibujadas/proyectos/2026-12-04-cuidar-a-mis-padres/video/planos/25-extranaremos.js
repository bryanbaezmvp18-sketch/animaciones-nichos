import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Porque algún día extrañaremos esos pequeños» Barrido a la sala de noche: él solo, sentado, mira la foto de sus padres;
// se le cae una lágrima.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tex = f(10).t("extranaremos"), Tfin = f(10).t("momentos");
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { z0: 1.1, z1: 1.2, oscuro: 0.3, tinte: "90,110,170", tinteAl: 0.3 });
  const s = p.elCara(g, t, 540, 1050, 1.7, { cara: k.expresion("triste", "llora", su(tr(t, Tex, Tex + 0.8))), pose: "sostiene", semilla: 2 });
  const [mx, my] = p.medio(s);
  p.fotoPadres(g, t, mx, my + 40, 1.4, 0.45);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.6 });
}
