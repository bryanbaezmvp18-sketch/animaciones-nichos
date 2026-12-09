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
// «Cuando estén preocupados, llena sus corazones de paz.» Barrido: su papá, preocupado con las cuentas en la mesa; la luz
// llega y respira en paz.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tpaz = f(7).t("paz"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { oscuro: 0.25, z0: 1.08, z1: 1.15 });
  const u = su(tr(t, Tpaz - 0.8, Tpaz + 0.2));
  k.rayosLuz(g, t, 540, -200, 0, 600, 1500, 0.7 * u);
  Q(g, t, PA, 540, 1700, 1.05, { postura: "sentada", silla: false, cara: k.expresion("preocupada", "paz", u), pose: k.poseFrente("cara en las manos", "manos al pecho", u), luz: u, semilla: 4 });
  g.fillStyle = "#6a3e22"; g.fillRect(-100, 1580, 1280, 36); g.fillStyle = "#3a2214"; g.fillRect(-100, 1616, 1280, 500);
  g.fillStyle = "#efe6d6"; for (let i = 0; i < 4; i++) { g.save(); g.translate(360 + i * 120, 1570); g.rotate((i - 1.5) * 0.15); g.fillRect(-50, -10, 100, 14); g.restore(); }
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
