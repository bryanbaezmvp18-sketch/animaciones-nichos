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
// «Dios conoce cada batalla que has librado en silencio.» Destello: arrodillada de noche, ora; sus batallas (nubecitas
// oscuras) suben a la luz y se vuelven oro.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c18", "#08060a");
  k.rayosLuz(g, t, 540, -200, 0, 600, 1500, 0.8); k.luzCalida(g, 540, 300, 700, 0.9);
  zoomEn(g, 540, 1200, mz(1.05, 1.15, su(tr(t, T0, Tfin))), () => {
    const s = k.figura(g, 540, 1720, { ...p.ELLA, postura: "arrodillada", cara: "ora arriba", pose: "orando", t, esc: 1.25, luz: 0.8, semilla: 11 });
    p.burbujas(g, t, s.pecho[0], s.pecho[1], 540, 380, tr(t, T0, Tfin + 0.3));
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
