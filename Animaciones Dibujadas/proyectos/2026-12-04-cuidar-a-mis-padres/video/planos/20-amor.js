import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «demostrarles mi amor» Barrido a la sala: él llega con flores para su mamá; ella se lleva las manos al pecho.
export const desde = (vv) => vv.frase(8).t("demostrarles") - 0.12;
export const entrada = "barrido";
const T0 = f(8).t("demostrarles") - 0.12, Tam = f(8).t("amor"), Tfin = f(8).t("todavia");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, Tam));
  Q(g, t, p.MAMI, 760, 1850, 1.05, { cara: k.expresion("sorpresa", "feliz", u), pose: "manos al pecho", giro: -0.4, semilla: 5 });
  const s = p.el(g, t, mz(200, 340, u), 1860, 1.08, { cara: "sonrie", pose: "sostiene", giro: 0.45, semilla: 2 });
  const [mx, my] = p.medio(s);
  p.flores(g, t, mx + 40, my - 60, 1.5);
  p.corazonesSuben(g, t, 650, 1200, tr(t, Tam - 0.1, Tfin + 0.5));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
