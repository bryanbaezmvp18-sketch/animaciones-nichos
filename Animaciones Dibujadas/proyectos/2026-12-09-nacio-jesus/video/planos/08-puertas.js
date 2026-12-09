import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…pero al llegar, no encontraron un lugar adecuado donde hospedarse.» Barrido hacia abajo: una calle de Belén de noche; José llama y las puertas se cierran una tras otra y las ventanas se apagan.
export const desde = (vv) => vv.frase(3).t("pero");
export const entrada = "barrido-abajo";
const T0 = f(3).t("pero"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.05, 1.0, u(t)), () => {
    p.calleBelen(g, t, tr(t, f(3).t("llegar"), f(3).t("hospedarse") + 0.2));
    p.fig(g, t, p.MARIA, 300, 1840, 0.8, { cara: "preocupada", pose: "manos al pecho", giro: 0.3 });
    p.fig(g, t, p.JOSE, mz(380, 720, u(t)), 1840, 0.85, { cara: "preocupada", pose: k.poseFrente("mano extendida", "abajo", ap(t, f(3).t("encontraron"), f(3).t("lugar"))), giro: -0.2, paso: u(t) < 0.9 ? t * 4 : null });
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
