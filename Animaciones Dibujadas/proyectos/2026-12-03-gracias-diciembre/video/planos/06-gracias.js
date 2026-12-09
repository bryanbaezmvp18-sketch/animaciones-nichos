import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «Hoy solamente quiero darte las gracias.» Barrido a la capilla: de rodillas, manos al pecho; la luz del vitral lo baña y
// aparece «GRACIAS».
export const desde = (vv) => vv.frase(2).t("solamente") - 0.14;
export const entrada = "barrido";
const T0 = f(2).t("solamente") - 0.14, Tgra = f(2).t("gracias"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { oscuro: 0.2, z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, Tgra));
  k.rayosLuz(g, t, 700, -200, 0, 700, 1700, 0.4 + 0.4 * u);
  p.el(g, t, 540, 1830, 1.1, { postura: "arrodillada", cara: k.expresion("ora", "paz", u), pose: "manos al pecho", luz: u, semilla: 7 });
  k.palabraAnimada(g, "GRACIAS", 540, 820, t, Tgra - 0.05, { tam: 130 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
