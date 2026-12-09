import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «En el nombre de Jesús, amén.» Zoom: el sueño cumplido: vuelve a casa y abraza a su mamá, con su esposa y su hija; luz
// dorada. «AMÉN».
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "zoom";
const T0 = f(12).inicio, Tamen = f(12).t("amen"), FIN = v.duracion;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, FIN, { z0: 1.12, z1: 1.05 });
  k.luzCalida(g, 540, 1000, 1000, 0.8);
  Q(g, t, p.ESPOSA, 820, 1830, 0.95, { cara: "feliz", pose: "manos al pecho", giro: -0.4, luz: 1, semilla: 5 });
  Q(g, t, p.HIJA, 960, 1850, 0.75, { cara: "ríe", pose: "brazos abiertos", giro: -0.4, luz: 1, semilla: 6 });
  k.abrazoLado(g, t, p.EL, p.MAMA, 430, 1830, 1.05, { juntos: 1, caraA: "feliz", caraB: "llora", luz: 1 });
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
