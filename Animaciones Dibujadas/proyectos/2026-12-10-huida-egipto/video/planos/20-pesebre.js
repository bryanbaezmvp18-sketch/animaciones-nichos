import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Y así, aquel niño que había nacido humildemente en un pesebre…» Fundido: el recuerdo dorado del pesebre bajo la estrella, como una foto antigua que se ilumina.
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "fundido";
const T0 = f(14).inicio, Tfin = f(14).t("comenzo");
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#3a2a20", b: "#100804" });
  p.estrellaBelen(g, t, 540, 520, 60, 1);
  k.haz(g, 540, 560, 1450, "255,236,180", 0.5, 140);
  g.fillStyle = "#1a120c"; g.fillRect(0, 1580, 1080, 340);
  p.establo(g, t, 540, 1600, 1.25, 1);
  g.save(); g.globalCompositeOperation = "color"; g.fillStyle = "rgba(200,150,80,0.45)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
