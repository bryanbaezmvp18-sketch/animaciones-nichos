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
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «¿Cuántas veces más tendrás que decir «estoy bien»,» Fotograma 0: sostiene delante de su cara una máscara sonriente.
export const desde = 0;
const Tbie = f(1).t("bien"), Tfin = f(1).t("cuando");
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1000, mz(1.0, 1.1, su(tr(t, 0, Tfin))) * k.golpeZoom(t, Tbie, 0.04), () => {
    const s = p.elCara(g, t, 540, 960, 2.3, { cara: "cansada", pose: { izq: [-60, -100], der: [60, -100] }, semilla: 2 });
    p.mascaraRota(g, t, s.cabeza[0], s.cabeza[1] + 10, 2.0, 0);
  });
  k.palabraAnimada(g, "«ESTOY BIEN»", 540, 1700, t, Tbie - 0.4, { tam: 96 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
