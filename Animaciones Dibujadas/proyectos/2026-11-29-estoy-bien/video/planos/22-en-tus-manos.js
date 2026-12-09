import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «En tus manos dejo mis preocupaciones, mi familia y mi futuro.» Barrido: arrodillado, entrega a unas manos de luz enormes
// sus preocupaciones (una nube), su familia (una foto) y su futuro (una puerta de luz).
export const desde = (vv) => vv.frase(15).inicio;
export const entrada = "barrido";
const T0 = f(15).inicio, Tpre = f(15).t("preocupaciones"), Tfam = f(15).t("familia"), Tfut = f(15).t("futuro"), Tfin = f(16).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3420", "#120c06");
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.6);
  zoomEn(g, 540, 1250, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    m.manoLuz(g, 400, 900, 1.6, 2.6, 1); m.manoLuz(g, 700, 900, 1.6, -2.6, 1);
    const sube = (t0) => su(tr(t, t0 - 0.3, t0 + 0.5));
    const a = sube(Tpre), b = sube(Tfam), c = sube(Tfut);
    if (a > 0) { g.save(); g.globalAlpha = a; g.fillStyle = "#4a4452"; for (const [dx, r] of [[-30, 40], [20, 46], [60, 34]]) { g.beginPath(); g.arc(mz(540, 460, a) + dx, mz(1400, 860, a), r, 0, Math.PI * 2); g.fill(); } g.restore(); }
    if (b > 0) { g.save(); g.globalAlpha = b; g.translate(mz(540, 560, b), mz(1400, 800, b)); g.fillStyle = "#6a4428"; g.fillRect(-70, -60, 140, 120); g.fillStyle = "#f6c890"; g.fillRect(-58, -48, 116, 96); k.figura(g, -24, 44, { ...p.ESPOSO, ...p.EL, cara: "feliz", t, esc: 0.12, sombra: false }); k.figura(g, 22, 44, { ...p.MAMA, cara: "feliz", t, esc: 0.12, sombra: false }); g.restore(); }
    if (c > 0) { g.save(); g.globalAlpha = c; g.translate(mz(540, 650, c), mz(1400, 860, c)); g.fillStyle = "#ffd9a0"; g.fillRect(-30, -60, 60, 110); g.fillStyle = "#7a5232"; g.fillRect(-30, -60, 20, 110); g.restore(); k.brillo(g, mz(540, 650, c), mz(1400, 860, c), 120, "255,214,150", c); }
    p.el(g, t, 540, 1800, 1.1, { postura: "arrodillada", cara: "ora arriba", pose: k.poseFrente("manos al pecho", "manos al cielo", su(tr(t, Tpre - 0.4, Tpre))), luz: 1, semilla: 19 });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
