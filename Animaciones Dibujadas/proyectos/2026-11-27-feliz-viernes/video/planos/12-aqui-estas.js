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
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Pero mírate… ¡aquí estás!» Destello: se pone de pie bajo un rayo de sol y abre los brazos. «¡AQUÍ ESTÁS!».
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Taqu = f(6).t("aqui"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  calido(g);
  const u = su(tr(t, Taqu - 0.4, Taqu + 0.2));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1700, 0.8);
  zoomEn(g, 540, 1300, mz(1.05, 1.15, su(tr(t, T0, Tfin))), () => dos(g, su(tr(t, T0 + 0.1, T0 + 0.5)), () => k.figura(g, 540, 1800, { ...p.ELLA, postura: "arrodillada", cara: "sorpresa", pose: "manos al pecho", t, esc: 1.2, luz: 1, semilla: 7 }), () => k.figura(g, 540, 1800, { ...p.ELLA, cara: k.expresion("sorpresa", "feliz", u), pose: k.poseFrente("manos al pecho", "brazos abiertos", u), t, esc: 1.2, luz: 1, semilla: 7 })));
  k.palabraAnimada(g, "¡AQUÍ ESTÁS!", 540, 700, t, Taqu - 0.05, { tam: 110 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
