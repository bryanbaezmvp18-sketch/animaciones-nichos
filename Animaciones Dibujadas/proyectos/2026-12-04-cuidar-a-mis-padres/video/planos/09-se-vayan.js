import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «No permitas que mis padres se vayan de este mundo» Barrido al camino con niebla: sus padres, de la mano, se alejan
// hacia la luz; él, a la izquierda, estira la mano preocupado.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tva = f(4).t("vayan"), Tfin = f(4).t("sin");
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0 + 0.2, Tfin));
  k.rayosLuz(g, t, 640, 700, Math.PI / 2, 400, 900, 0.4);
  k.brillo(g, 640, 1000, 500, "255,236,200", 0.5);
  g.save(); g.globalAlpha = 1 - 0.55 * u;
  k.deLaMano(g, t, { ...p.PAPA, cara: "paz", esc: mz(0.8, 0.45, u) }, { ...p.MAMI, cara: "paz", esc: mz(0.78, 0.44, u) }, 680, mz(1600, 1320, u), mz(0.8, 0.45, u), { sep: 300 });
  g.restore();
  p.el(g, t, 240, 1880, 1.1, { cara: k.expresion("preocupada", "llora", su(tr(t, Tva, Tfin))), pose: k.poseFrente("abajo", "mano extendida", su(tr(t, T0, Tva))), giro: 0.5, semilla: 2 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5, velo: 0.9 });
}
