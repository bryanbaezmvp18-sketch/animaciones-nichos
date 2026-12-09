import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…de perder lo que amas» Destello: le alarga la mano a su hija, que se aleja en la oscuridad y se deshace en polvo.
export const desde = (vv) => vv.frase(2).t("perder");
export const entrada = "destello";
const T0 = f(2).t("perder"), Tama = f(2).t("amas"), Tfin = f(2).t("o");
export function dibuja(g, t) {
  oscuro(g, "#24182a", "#060408");
  const se = su(tr(t, Tama - 0.2, Tfin + 0.2));
  k.luzCalida(g, 760, 1300, 600, 0.6 * (1 - se));
  g.save(); g.globalAlpha = 1 - se;
  k.figura(g, mz(760, 860, se), 1720, { tipo: "nina", cara: "sonrie", pose: "saluda", giro: -0.4, t, esc: 1.15, semilla: 5 });
  g.restore();
  if (se > 0) { const az = k.azar(4); for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(242,200,140,${(1 - se) * az()})`; g.fillRect(800 + (az() - 0.5) * 300, 1100 + az() * 600 - se * 300 * az(), 6, 6); } }
  k.figura(g, 340, 1760, { ...p.ELLA, ropa: p.ELLA.ropa, cara: k.expresion("sonrie", "llora", su(tr(t, T0, Tama))), pose: "mano extendida", giro: 0.45, t, esc: 1.2, semilla: 2 });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
