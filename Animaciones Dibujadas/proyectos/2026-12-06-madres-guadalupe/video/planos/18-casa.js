import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y ayúdalos a regresar con bien a casa.» Barrido a la casa: el hijo llega con su maleta y, en «casa», madre e hijo se
// abrazan.
export const desde = (vv) => vv.frase(7).t("ayúdalos") - 0.2;
export const entrada = "barrido";
const T0 = f(7).t("ayúdalos") - 0.2, Tc = f(7).t("casa"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  if (t < Tc - 0.3) {
    const c = k.camina(t, T0, Tc - 0.3, 1000, 680);
    Q(g, t, M.MADRE, 330, 1880, 1.05, { cara: "sorpresa", pose: "brazos abiertos", semilla: 21 });
    Q(g, t, M.HIJO, c.x, 1880, 1.05, { cara: "feliz", pose: "abajo", paso: c.paso, giro: c.giro, semilla: 9 });
    k.objeto(g, "maleta", c.x + 170, 1880, 0.7);
  } else {
    k.objeto(g, "maleta", 830, 1880, 0.7);
    k.abrazoLado(g, t, M.MADRE, M.HIJO, 480, 1880, 1.05, { caraA: "llora", caraB: "feliz", juntos: su(tr(t, Tc - 0.3, Tc + 0.4)), luz: 0.4 });
    p.corazonesSuben?.(g, t, 480, 1000, su(tr(t, Tc, Tc + 0.6)));
  }
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
