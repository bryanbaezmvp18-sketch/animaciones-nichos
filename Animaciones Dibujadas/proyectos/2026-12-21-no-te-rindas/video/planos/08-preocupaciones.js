import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as al from "../alegria.js";
import * as vo from "../volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const piedras = (g, x, y, s, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «sus preocupaciones» Barrido a un primer plano en la cocina: ella, preocupada, rodeada de nubes con sus
// preocupaciones (cuentas, trabajo, hijos, salud) que giran alrededor de su cabeza.
export const desde = (vv) => vv.frase(5).t("sus", 2);
export const entrada = "barrido";
const T0 = f(5).t("sus", 2), Tfin = f(5).t("y");
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.1, z1: 1.18, oscuro: 0.15 });
  ella(g, t, 540, 2500, 1.75, { cara: "preocupada", pose: "abajo" });
  p.nubesPreocupacion(g, t, 540, 820, su(tr(t, T0, T0 + 0.4)), ["Cuentas", "Trabajo", "Hijos", "Salud"], 0);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
