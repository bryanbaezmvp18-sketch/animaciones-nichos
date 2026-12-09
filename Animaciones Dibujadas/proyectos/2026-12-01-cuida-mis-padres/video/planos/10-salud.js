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
// «Dios mío, bendice su salud,» Barrido al hospital: el médico revisa a su mamá y le da buenas noticias; ella sonríe.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tsal = f(5).t("salud"), Tfin = f(5).t("protege");
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.rayosLuz(g, t, 760, -200, 0, 500, 1500, 0.5 * su(tr(t, Tsal - 0.3, Tsal + 0.4)));
  k.figura(g, 320, 1820, { tipo: "medico", cara: "sonrie", habla: 0.5, pose: "mano extendida", giro: 0.4, t, esc: 0.95, semilla: 10 });
  Q(g, t, MA, 720, 1830, 0.92, { cara: k.expresion("preocupada", "feliz", su(tr(t, Tsal, Tfin))), pose: "manos al pecho", giro: -0.4, semilla: 5 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
