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
// «No permitas que una mala experiencia transforme tu bondad en amargura.» Barrido a su corazón, enorme: se agrieta y se
// oscurece y le salen espinas; en «amargura» unas manos de luz lo sostienen y la sombra se detiene.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tmal = f(9).t("mala"), Tama = f(9).t("amargura"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1614", "#080505");
  const sost = su(tr(t, Tama - 0.2, Tfin));
  const os = su(tr(t, Tmal, Tama)) * (1 - 0.8 * sost);
  zoomEn(g, 540, 1150, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.corazonGrande(g, t, 540, 1150, 260, { grietas: su(tr(t, T0, Tama)), oscuro: os, brillo: 0.4 + 0.4 * sost });
    m.manoLuz(g, 330, 1430, 1.3, 1.1, sost); m.manoLuz(g, 750, 1430, 1.3, -1.1, sost);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
