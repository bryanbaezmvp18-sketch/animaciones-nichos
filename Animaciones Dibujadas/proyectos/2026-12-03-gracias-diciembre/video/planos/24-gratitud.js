import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «…y gratitud a nuestros corazones.» Barrido: a la mesa, la familia da gracias tomada de las manos; suben corazones.
export const desde = (vv) => vv.frase(10).t("gratitud");
export const entrada = "barrido";
const T0 = f(10).t("gratitud"), Tcor = f(10).t("corazones"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.luces(g, t, 380, 1);
  p.el(g, t, 300, 1700, 0.95, { postura: "sentada", silla: false, cara: "ora", pose: "orando", giro: 0.3, semilla: 27 });
  Q(g, t, p.HIJA, 540, 1700, 0.85, { postura: "sentada", silla: false, cara: "ora", pose: "orando", semilla: 28 });
  Q(g, t, p.ESPOSA, 780, 1700, 0.92, { postura: "sentada", silla: false, cara: "ora", pose: "orando", giro: -0.3, semilla: 29 });
  g.fillStyle = "#6a3e22"; g.fillRect(-100, 1560, 1280, 36); g.fillStyle = "#3a2214"; g.fillRect(-100, 1596, 1280, 500);
  m.vela(g, t, 540, 1560, 1.0, 1, 1);
  p.corazonesSuben(g, t, 540, 1300, tr(t, Tcor - 0.4, Tfin + 0.5));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
