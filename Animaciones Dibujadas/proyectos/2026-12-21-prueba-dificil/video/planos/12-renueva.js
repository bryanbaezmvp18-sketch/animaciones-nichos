import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as de from "../deudas.js";
import * as eb from "../estoybien.js";
import * as vo from "../volver.js";
import * as ca from "../caracter.js";
import * as fa from "../familia.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// el protagonista de este video: chaqueta azul
const JOSE = { tipo: "hombre", ropa: { chaqueta: "#2f6bb0", chaqueta2: "#1d4578", claro: "#5f95d6" } };
const ESPOSA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#c2508a", chaqueta2: "#8a2f5e", claro: "#e07fb0", pelo: "#2a1a12" } };
const el = (g, t, x, suelo, esc, o = {}) => Q(g, t, JOSE, x, suelo, esc, { semilla: 7, ...o });
// «Donde falten fuerzas, renueva su espíritu.» Destello a la playa de día: él, sentado y agotado junto a una vasija
// rota; en «renueva» los pedazos se unen con oro y brotan flores; él se pone de pie con fuerza.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tre = f(7).t("renueva"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "playa-dia", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  const u = su(tr(t, Tre - 0.15, Tre + 0.6)), w2 = su(tr(t, Tre + 0.5, Tre + 0.85));
  k.brillo(g, 760, 1500, 500, "255,214,120", 0.6 * u);
  vo.vasija(g, t, 760, 1560, 0.9, { rompe: 1, une: u, flores: w2 });
  g.save(); g.globalAlpha = 1 - w2; el(g, t, 300, 1880, 1.05, { postura: "sentada", silla: false, cara: "cansada", pose: "abajo", giro: 0.4 }); g.restore();
  g.save(); g.globalAlpha = w2; el(g, t, 300, 1880, 1.05, { cara: "feliz", pose: "brazos abiertos", giro: 0.4, luz: 0.6 }); g.restore();
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
