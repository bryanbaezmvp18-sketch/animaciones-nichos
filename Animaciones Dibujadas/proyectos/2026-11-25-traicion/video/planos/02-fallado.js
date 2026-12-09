import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «…traición? No es solamente que alguien te haya fallado…» Destello: el corazón de luz entre las dos se parte; la amiga
// se da la vuelta y se va.
export const desde = (vv) => vv.frase(1).t("traicion");
export const entrada = "destello";
const T0 = f(1).t("traicion"), Tfal = f(2).t("fallado"), Tfin = f(2).t("despues");
export function dibuja(g, t) {
  p.oscuro(g, "#24182a", "#060408");
  const va = su(tr(t, Tfal - 0.3, Tfin));
  zoomEn(g, 540, 1200, mz(1.05, 1.15, su(tr(t, T0, Tfin))), () => {
    g.save(); g.globalAlpha = 1 - 0.7 * va; p.amiga(g, t, mz(720, 920, va), 1800, mz(1.2, 0.95, va), { cara: { enojo: 0.4 }, giro: 0.8, semilla: 3 }); g.restore();
    p.ellaPie(g, t, 360, 1800, 1.2, { cara: k.expresion("sorpresa", "triste", su(tr(t, T0 + 0.3, Tfal))), pose: k.poseFrente("abajo", "mano extendida", su(tr(t, Tfal - 0.2, Tfal + 0.3))), giro: 0.4, semilla: 2 });
    p.corazonLuz(g, 540, 1180, 80, { grieta: su(tr(t, T0 + 0.1, T0 + 0.6)), oscuro: su(tr(t, T0 + 0.4, Tfal)) });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
