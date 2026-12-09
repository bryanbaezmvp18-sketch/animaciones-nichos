import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Ora, confía…» Zoom: arrodillada junto a una vela, ora; en «confía» levanta la cara y la luz la envuelve.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "zoom";
const T0 = f(9).inicio, Tcon = f(9).t("confia"), Tfin = f(9).t("da");
export function dibuja(g, t) {
  oscuro(g, "#24160e", "#060404");
  const luz = su(tr(t, Tcon - 0.2, Tcon + 0.4));
  const z = mz(1.1, 1.2, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1300); g.scale(z, z); g.translate(-540, -1300);
  m.vela(g, t, 830, 1700, 1.2, 0.8, 1);
  k.figura(g, 480, 1720, { ...p.ELLA, postura: "arrodillada", cara: k.expresion("ora", "ora arriba", luz), pose: "orando", t, esc: 1.2, luz: 0.4 + 0.6 * luz, semilla: 3 });
  g.restore();
  k.rayosLuz(g, t, 480, -200, 0, 600, 1500, 0.7 * luz);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
