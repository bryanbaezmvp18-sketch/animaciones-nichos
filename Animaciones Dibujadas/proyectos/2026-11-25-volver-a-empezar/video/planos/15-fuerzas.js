import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «Dios puede darte nuevas fuerzas,» Barrido: se pone de pie, firme, con la luz detrás.
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tfue = f(9).t("fuerzas"), Tfin = f(9).t("sanar");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2418", "#0e0806");
  const u = su(tr(t, T0, Tfue + 0.3));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.7 * u); k.luzCalida(g, 540, 900, 900, 0.5 + 0.4 * u);
  zoomEn(g, 540, 1300, mz(1.0, 1.12, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tfue, 0.05), () => dos(g, su(tr(u, 0.35, 0.65)), () => k.figura(g, 540, 1800, { ...p.ELLA, postura: "arrodillada", cara: k.expresion("cansada", "esperanza", u), pose: k.poseFrente("abajo", "en la cintura", u), luz: u, t, esc: 1.3, semilla: 15 }), () => k.figura(g, 540, 1800, { ...p.ELLA, postura: "de pie", cara: k.expresion("cansada", "esperanza", u), pose: k.poseFrente("abajo", "en la cintura", u), luz: u, t, esc: 1.3, semilla: 15 })));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
