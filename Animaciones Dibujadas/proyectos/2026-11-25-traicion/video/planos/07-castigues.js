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
// «No te castigues por haber tenido un corazón sincero.» Barrido: carga un saco pesado de culpa; en «corazón» lo suelta y
// en su pecho brilla un corazón de luz.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tcor = f(5).t("corazon"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  const suelta = su(tr(t, Tcor - 0.4, Tcor + 0.2));
  k.luzCalida(g, 540, 1100, 800, 0.3 + 0.5 * suelta);
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.ellaPie(g, t, 540, 1800, 1.3, { cara: k.expresion("cansada", "paz", suelta), pose: k.poseFrente("sostiene", "manos al pecho", suelta), inclina: 0.15 * (1 - suelta), semilla: 7 });
    const [mx, my] = medio(s);
    p.saco(g, mx, mz(my + 40, 1720, suelta * suelta), 0.9, suelta * 0.4);
    p.corazonLuz(g, s.pecho[0], s.pecho[1] - 20, 46, { al: suelta });
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
