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
// «Él sabe cuánto te ha costado llegar hasta aquí.» Barrido: en lo alto de la colina; la cámara sube por el camino que
// recorrió y cada vuelta se enciende.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Taqu = f(10).t("aqui"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  const u = su(tr(t, T0, Tfin));
  const c = { x: mz(380, 560, u), y: mz(1500, 1120, u), z: mz(1.2, 1.35, u) };
  p.colina(g, t, c, tr(t, T0, Taqu + 0.1), 1);
  p.conCam(g, c, (g) => k.figura(g, 620, 1115, { ...p.ELLA, cara: k.expresion("cansada", "feliz", su(tr(t, Taqu - 0.3, Tfin))), pose: k.poseFrente("abajo", "manos al pecho", su(tr(t, Taqu - 0.3, Tfin))), t, esc: 0.42, luz: 1, semilla: 12 }));
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55, bokeh: 0.3 });
}
