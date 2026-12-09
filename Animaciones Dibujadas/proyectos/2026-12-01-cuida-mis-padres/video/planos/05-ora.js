import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «Señor, hoy quiero pedirte algo desde lo más profundo de mi corazón:» Barrido: de noche, arrodillado junto a la cama, ora;
// su corazón brilla.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tcor = f(3).t("corazon"), Tfin = f(3).t("cuida");
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { oscuro: 0.35, z0: 1.05, z1: 1.15 });
  k.rayosLuz(g, t, 540, -200, 0, 600, 1600, 0.5);
  const az = k.azar(31); for (let i = 0; i < 18; i++) { const y = 1700 - ((t * 60 + az() * 1400) % 1400); k.brillo(g, 200 + az() * 680, y, 10, "255,226,170", 0.6 * az()); }
  const s = p.el(g, t, 540, 1820, 1.15 + 0.06 * su(tr(t, T0, Tfin)), { postura: "arrodillada", cara: "ora arriba", pose: "manos al pecho", luz: 0.6, semilla: 6 });
  const u = su(tr(t, Tcor - 0.3, Tcor + 0.3)); k.brillo(g, medio(s)[0], medio(s)[1] - 20, 260, "255,140,120", u); p.corazonLuz(g, medio(s)[0], medio(s)[1] - 20, 40, { al: u });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
