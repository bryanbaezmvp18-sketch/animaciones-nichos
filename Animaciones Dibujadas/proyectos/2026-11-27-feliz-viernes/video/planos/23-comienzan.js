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
// «La semana termina, pero las oportunidades que Dios puede darte apenas comienzan.» Destello: el sol se pone… y en
// «oportunidades» se abre una puerta de luz al amanecer.
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "destello";
const T0 = f(14).inicio, Tter = f(14).t("termina"), Topo = f(14).t("oportunidades"), Tfin = f(15).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: 1260, z: mz(1.15, 1.3, su(tr(t, T0, Tfin))) };
  const ab = su(tr(t, Topo - 0.3, Topo + 0.8));
  p.amanecer(g, t, c, mz(0.9, 0.15, su(tr(t, T0, Tter + 0.5))) * (1 - ab) + ab);
  p.conCam(g, c, (g) => {
    pu.puerta(g, 650, 1660, 300, 620, { abre: ab, luz: 0.5 + 0.5 * ab, t });
    k.brillo(g, 650, 1350, 600, "255,214,150", 0.7 * ab);
    k.figura(g, 330, 1700, { ...p.ELLA, cara: k.expresion("paz", "feliz", ab), pose: k.poseFrente("abajo", "mano extendida", ab), giro: 0.5, t, esc: 0.95, luz: ab, semilla: 17 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4 });
}
