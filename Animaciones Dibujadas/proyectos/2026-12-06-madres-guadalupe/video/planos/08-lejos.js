import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «por las que lo tienen lejos» Barrido a la calle: el hijo se va con su mochila; la madre se despide desde la puerta.
export const desde = (vv) => vv.frase(3).t("las") - 0.15;
export const entrada = "barrido";
const T0 = f(3).t("las") - 0.15, Tfin = f(3).t("quienes") - 0.2;
export function dibuja(g, t) {
  p.fondo(g, "calle-dia", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const c = k.camina(t, T0, Tfin + 0.3, 640, 960);
  Q(g, t, { tipo: "migrante", tono: "moreno" }, c.x, 1700, 0.62, { cara: "triste", pose: "abajo", paso: c.paso, giro: c.giro, semilla: 9 });
  Q(g, t, M.MADRE, 280, 1900, 1.1, { cara: "llora", pose: "saluda", giro: 0.4, semilla: 21 });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
