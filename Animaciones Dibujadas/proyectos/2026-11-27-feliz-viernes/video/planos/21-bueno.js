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
// «Porque no necesitas tener una vida perfecta para reconocer que Dios ha sido bueno contigo.» Barrido a su sala sencilla:
// su hija juega y se ríe; entra el sol y en «bueno» todo se llena de luz dorada.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "barrido";
const T0 = f(12).inicio, Tbue = f(12).t("bueno"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: 1220, z: mz(1.05, 1.15, su(tr(t, T0, Tfin))) };
  const u = su(tr(t, Tbue - 0.4, Tbue + 0.4));
  p.salaDia(g, t, c, 0.5 + 0.5 * u);
  p.conCam(g, c, (g) => {
    k.figura(g, 780, 1700, { ...p.HIJA, cara: "ríe", pose: k.poseFrente("abajo", "brazos abiertos", 0.5 + 0.5 * Math.sin(t * 6)), giro: -0.3, t, esc: 0.9, semilla: 3 });
    k.figura(g, 380, 1680, { ...p.ELLA, cara: k.expresion("sonrie", "feliz", u), pose: "manos al pecho", giro: 0.3, t, esc: 1.05, luz: u, semilla: 15 });
  });
  if (u > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,200,120,${0.12 * u})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55, bokeh: 0.3 });
}
