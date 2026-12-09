import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «No permitas que las preocupaciones nos roben» Barrido hacia abajo: ella, absorta en su laptop bajo una nube oscura, no ve que su hijo le ofrece la pelota para jugar.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido-abajo";
const T0 = f(9).inicio, Tfin = f(9).t("momentos");
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.04, z1: 1.12, oscuro: 0.3 });
  const s = p.mami(g, t, 380, 1760, 1.05, { postura: "sentada", silla: false, cara: "preocupada", pose: { izq: [-90, 200], der: [90, 200] }, semilla: 15 });
  p.mesa(g, 1560, "#5a4a5a", "#3a2e3a");
  p.laptop(g, t, 380, 1560, 0.95);
  p.nubeOscura(g, t, 380, 900, 150, ap(t, T0, f(9).t("preocupaciones")), 0.4);
  p.quien(g, t, p.NINO, 820, 1840, 0.8, { cara: "triste", pose: "sostiene", giro: -0.4, semilla: 151 });
  k.objeto(g, "globo", 830, 1300, 0.9);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
