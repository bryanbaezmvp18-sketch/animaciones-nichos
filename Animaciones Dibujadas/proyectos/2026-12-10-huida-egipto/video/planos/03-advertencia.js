import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…un ángel apareció con una advertencia aterradora.» Destello: dentro de la casa a oscuras, un ángel aparece en un estallido de luz; con «aterradora» un relámpago y todo tiembla.
export const desde = (vv) => vv.frase(2).t("un");
export const entrada = "destello";
const T0 = f(2).t("un"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.05, z1: 1.12, oscuro: 0.6 });
  const a = ap(t, T0, f(2).t("aparecio") + 0.2), z = ap(t, f(2).t("aterradora") - 0.1, f(2).t("aterradora") + 0.1);
  const tb = z * (1 - ap(t, f(2).t("aterradora") + 0.1, Tfin)) * Math.sin(t * 50) * 12;
  k.rayosLuz(g, t, 540 + tb, 300, Math.PI / 2, 600, 1500, 0.6 * a);
  k.brillo(g, 540, 900, 800, "255,240,200", 0.7 * a);
  g.save(); g.globalAlpha *= a; p.fig(g, t, p.ANGEL, 540 + tb, 1700, 1.1, { cara: "preocupada", pose: "brazos abiertos", alas: 1.0, habla: 0.4 }); g.restore();
  if (z > 0) { g.save(); g.fillStyle = `rgba(230,235,255,${0.5 * z * (1 - ap(t, f(2).t("aterradora") + 0.1, f(2).t("aterradora") + 0.4))})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.4 });
}
