import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Porque mañana será una nueva oportunidad para seguir adelante de tu mano.» Fundido: el sol sale sobre las montañas; él mira el horizonte y en «seguir» una figura de luz llega a su lado y caminan juntos, de la mano, hacia el sol.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "fundido";
const T0 = f(11).inicio, Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.14, z1: 1.04, y0: 1020, y1: 960 });
  const sol = su(tr(t, T0, f(11).t("oportunidad") + 0.3));
  k.brillo(g, 540, 900, 900, "255,214,150", 0.4 + 0.4 * sol);
  const j = su(tr(t, f(11).t("seguir") - 0.4, f(11).t("seguir") + 0.3)), anda = tr(t, f(11).t("seguir"), Tfin);
  if (j < 0.999) { g.save(); g.globalAlpha *= 1 - j; p.el(g, t, 540, 1820, 1.0, { cara: "esperanza", pose: "manos al pecho", semilla: 20 }); g.restore(); }
  if (j > 0.001) { g.save(); g.globalAlpha *= j; k.brillo(g, 680, 1300, 600, "255,236,200", 0.5); k.deLaMano(g, t, { ...p.EL, cara: "sonrie" }, { tipo: "jesus", cara: "paz", luz: 0.8 }, 540, 1820 - anda * 60, 1.0 - anda * 0.08, { paso: t * 4 }); g.restore(); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
