import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Pero escucha esto…» Destello: una luz cálida baja del techo; ella levanta la vista, sorprendida, y nace la esperanza.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tesc = f(4).t("escucha"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  noche(g, t, { x: 500, y: 1000, z: 1.3 });
  g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, 0, 1080, 1920);
  const luz = su(tr(t, T0, Tesc + 0.4));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * luz);
  k.luzCalida(g, 540, 700, 900, 0.8 * luz);
  const z = mz(1.0, 1.08, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
  p.ella(g, t, 540, 940, 2.6, { cara: k.expresion("sorpresa", "esperanza", su(tr(t, Tesc, Tfin))), pose: "manos al pecho", luz, semilla: 3 });
  g.restore();
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
