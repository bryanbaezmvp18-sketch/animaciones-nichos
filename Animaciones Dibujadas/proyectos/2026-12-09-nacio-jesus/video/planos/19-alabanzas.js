import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Y mientras el cielo se llenaba de alabanzas,» Destello: el cielo se llena de querubines que cantan y notas musicales de luz que giran.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "destello";
const T0 = f(10).inicio, Tfin = f(10).t("ellos");
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#4a3a7a", b: "#14102a" });
  const l = tr(t, T0, f(10).t("alabanzas") + 0.3);
  k.brillo(g, 540, 900, 1000, "255,226,170", 0.4 * su(l));
  [[220, 700, 0.6], [540, 520, 0.7], [860, 700, 0.6], [330, 1100, 0.55], [750, 1100, 0.55]].forEach(([x, y, s], i) => { const a = su(tr(l, i * 0.12, i * 0.12 + 0.35)); if (a <= 0) return; g.save(); g.globalAlpha *= a; p.fig(g, t, { tipo: "querubin" }, x, y + 360 * s + Math.sin(t * 2 + i) * 15, s, { cara: "feliz", habla: 0.8, pose: i % 2 ? "manos al cielo" : "brazos abiertos", alas: 1.0, semilla: i + 3 }); g.restore(); });
  p.notas(g, t, 540, 900, l, { n: 22, radio: 480 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
