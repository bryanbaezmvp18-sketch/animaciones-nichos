import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const manana = (g) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#f6c890"); bg.addColorStop(1, "#7a4a30"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); k.luzCalida(g, 540, 800, 1000, 0.7); };
const ESPOSO = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSO, ...o, t, esc });
const HIJA = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Señor, cuida a mi familia,» Barrido: ella, su esposo y su hija juntos en la sala; una cúpula de luz los cubre.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tfam = f(8).t("familia"), Tfin = f(8).t("protege");
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    p.abrazoLado(g, t, p.ELLA, p.ESPOSO, 440, 1800, 1.05, { juntos: 1, caraA: "feliz", caraB: "feliz" });
    HIJA(g, t, 790, 1830, 0.9, { cara: "ríe", pose: "brazos abiertos", semilla: 4 });
    p.cupula(g, t, 560, 1800, 560, su(tr(t, Tfam - 0.5, Tfam + 0.3)));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
