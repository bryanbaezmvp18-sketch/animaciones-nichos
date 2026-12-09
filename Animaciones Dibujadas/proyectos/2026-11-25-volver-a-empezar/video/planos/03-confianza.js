import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «Quizás alguien destruyó tu confianza,» Barrido: sostiene un corazón de cristal y en «destruyó» se parte en dos.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tdes = f(2).t("destruyo"), Tfin = f(2).t("perdiste");
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c20", "#080506");
  zoomEn(g, 540, 1100, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tdes + 0.1, 0.04), () => {
    const s = p.ella(g, t, 540, 900, 1.9, { cara: k.expresion("preocupada", "llora", su(tr(t, Tdes, Tfin))), pose: "sostiene", semilla: 4 });
    p.corazonLuz(g, medio(s)[0], medio(s)[1] - 110, 80, { grieta: su(tr(t, Tdes, Tdes + 0.5)), oscuro: su(tr(t, Tdes + 0.2, Tfin)) });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
