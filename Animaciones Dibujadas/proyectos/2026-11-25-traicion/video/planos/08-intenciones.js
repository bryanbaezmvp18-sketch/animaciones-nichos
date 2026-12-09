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
// «Tú actuaste con amor, con buenas intenciones y con la esperanza de recibir lo mismo.» Zoom a un recuerdo cálido: le da
// un regalo a su amiga, las dos sonríen; corazones.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "zoom";
const T0 = f(6).inicio, Tbue = f(6).t("buenas"), Tesp = f(6).t("esperanza"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#5a3a24", "#1a0e08");
  k.luzCalida(g, 540, 1000, 1000, 0.9);
  zoomEn(g, 540, 1250, mz(1.0, 1.25, su(tr(t, T0, Tfin))), () => {
    const da = su(tr(t, Tbue - 0.3, Tbue + 0.5));
    p.amiga(g, t, 740, 1800, 1.15, { cara: "feliz", pose: k.poseFrente("abajo", "sostiene", da), giro: -0.4, semilla: 3 });
    const s = p.ellaPie(g, t, 350, 1800, 1.15, { cara: "feliz", pose: k.poseFrente("sostiene", "mano extendida", da), giro: 0.45, semilla: 2 });
    p.regalo(g, mz(medio(s)[0], 620, da), mz(medio(s)[1] - 40, 1320, da), 0.9, 0.05 * Math.sin(t * 3));
    p.corazonesSuben(g, t, 540, 1300, tr(t, T0 + 0.2, Tfin));
  });
  p.corazonLuz(g, 540, 700, 40, { al: su(tr(t, Tesp - 0.2, Tesp + 0.3)) });
  sepia(g, 0.35);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.6 });
}
