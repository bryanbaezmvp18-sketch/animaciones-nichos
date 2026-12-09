import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «…o viviste una situación que te dejó el corazón hecho pedazos.» Barrido: de rodillas, recoge los pedazos de su corazón
// del suelo.
export const desde = (vv) => vv.frase(2).t("o");
export const entrada = "barrido";
const T0 = f(2).t("o"), Tped = f(2).t("pedazos"), Tfin = f(3).inicio;
const TROZOS = [[-120, 40, 0.4], [-40, 70, -0.6], [60, 30, 0.9], [140, 80, -0.3], [10, 110, 1.4], [-180, 100, -1]];
export function dibuja(g, t) {
  p.oscuro(g, "#2a1614", "#080505");
  zoomEn(g, 540, 1500, mz(1.05, 1.2, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tped, 0.04), () => {
    k.figura(g, 540, 1720, { ...p.ELLA, postura: "arrodillada", cara: "llora", pose: { izq: [-60, 330], der: [70, 330] }, inclina: 0.15, t, esc: 1.15, semilla: 6 });
    TROZOS.forEach(([dx, dy, r], i) => { g.save(); g.translate(540 + dx * 1.6, 1720 + dy * 0.6); g.rotate(r); g.fillStyle = "#c83a3a"; g.beginPath(); g.moveTo(0, -30); g.lineTo(34, 6); g.lineTo(-8, 30); g.lineTo(-30, -6); g.closePath(); g.fill(); g.restore(); k.brillo(g, 540 + dx * 1.6, 1720 + dy * 0.6, 60, "255,120,100", 0.4); });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
