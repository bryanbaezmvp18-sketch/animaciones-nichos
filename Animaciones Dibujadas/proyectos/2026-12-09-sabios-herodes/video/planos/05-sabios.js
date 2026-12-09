import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…unos sabios de Oriente habían visto una estrella extraordinaria.» Fundido: los tres sabios miran al cielo; con «estrella» aparece una estrella enorme con un fogonazo y ellos la señalan asombrados.
export const desde = (vv) => vv.frase(2).t("sabios");
export const entrada = "fundido";
const T0 = f(2).t("sabios"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  const e = ap(t, f(2).t("estrella") - 0.15, f(2).t("estrella") + 0.25);
  p.cieloNoche(g, t, { a: "#2a2050", b: "#0a0818", n: 120 });
  k.brillo(g, 540, 420, 900, "255,240,200", 0.6 * e);
  p.estrellaBelen(g, t, 540, 420, mz(10, 90, e), e);
  if (e > 0) k.rayosLuz(g, t, 540, 420, Math.PI / 2, 300, 1400, 0.4 * e);
  g.fillStyle = "#3a2a2a"; g.fillRect(0, 1680, 1080, 240);
  const cara = k.expresion("paz", "sorpresa", e), seña = ap(t, f(2).t("visto"), f(2).t("estrella"));
  p.fig(g, t, p.SABIOS[0], 230, 1860, 0.95, { cara, pose: k.poseFrente("abajo", "manos al cielo", e), giro: 0.3 });
  p.fig(g, t, p.SABIOS[1], 540, 1860, 1.0, { cara, pose: k.poseFrente("manos al pecho", "señala", seña) });
  p.fig(g, t, p.SABIOS[2], 850, 1860, 0.95, { cara, pose: k.poseFrente("abajo", "brazos abiertos", e), giro: -0.3 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
