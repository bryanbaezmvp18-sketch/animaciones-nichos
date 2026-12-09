import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «…y las veces que han dicho «estoy bien»,» Barrido a la videollamada: arriba él sonríe y dice «estoy bien»; abajo su mamá lo
// escucha feliz.
export const desde = (vv) => vv.frase(4).t("y");
export const entrada = "barrido";
const T0 = f(4).t("y"), Tbie = f(4).t("bien"), Tfin = f(4).t("aunque");
export function dibuja(g, t) {
  p.llamadaPartida(g, t, (g) => {
    p.oscuro(g, "#3a2a24", "#100a08"); k.luzCalida(g, 540, 500, 700, 0.6);
    p.elCara(g, t, 540, 560, 1.7, { cara: { sonrisa: 0.6, triste: 0.5, rubor: 0.2 }, habla: su(tr(t, T0 + 0.3, Tbie + 0.4)) * 0.8, semilla: 11 });
  }, (g) => {
    k.fondoFoto(g, "casa-humilde", { x: 540, y: 700, z: 1.2 });
    p.quien(g, t, p.MAMA, 540, 1600, 1.4, { cara: "feliz", habla: 0.4, pose: { izq: [-122, 272], der: [60, -110] }, semilla: 4 });
  });
  k.palabraAnimada(g, "«ESTOY BIEN»", 540, 900, t, Tbie - 0.35, { tam: 90 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
