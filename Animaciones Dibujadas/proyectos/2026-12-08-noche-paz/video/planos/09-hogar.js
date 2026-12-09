import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Bendice mi hogar, protege a mi familia» Zoom: su casa de noche, con las ventanas encendidas; una cúpula de luz baja del cielo y la cubre.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "zoom";
const T0 = f(5).inicio, Tfin = f(5).t("y");
export function dibuja(g, t) {
  p.fondo(g, "cielo-estrellado", t, T0, Tfin, { z0: 1.0, z1: 1.05 });
  p.noche(g, 0.25);
  g.fillStyle = "#141626"; g.beginPath(); g.moveTo(0, 1500); g.quadraticCurveTo(540, 1420, 1080, 1500); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
  p.zoomEn(g, 540, 1460, mz(1.0, 1.12, u(t)), () => {
    p.casita(g, 540, 1500, 2.0, 1);
    p.cupula(g, t, 540, 1520, 560, su(tr(t, f(5).t("bendice"), f(5).t("familia"))));
  });
  k.rayosLuz(g, t, 540, -100, 0, 500, 1500, 0.4 * su(tr(t, f(5).t("bendice"), f(5).t("familia"))));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
