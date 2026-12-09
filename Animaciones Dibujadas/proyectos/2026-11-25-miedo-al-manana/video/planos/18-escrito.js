import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Porque tu futuro todavía no está escrito,» Destello: un libro abierto con las páginas en blanco que pasan solas; en
// «escrito» se iluminan y aparece una pluma de luz.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "destello";
const T0 = f(10).inicio, Tesc = f(10).t("escrito"), Tfin = f(10).t("y");
export function dibuja(g, t) {
  oscuro(g, "#2a1c14", "#060404");
  const s = mz(0.95, 1.05, su(tr(t, T0, Tfin)));
  p.libro(g, t, 540, 1260, s, { brillo: su(tr(t, Tesc - 0.2, Tesc + 0.5)), pluma: su(tr(t, Tesc, Tesc + 0.5)) });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
