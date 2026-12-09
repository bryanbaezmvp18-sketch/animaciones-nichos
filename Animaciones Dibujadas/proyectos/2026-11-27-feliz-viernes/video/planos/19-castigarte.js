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
// «Así que este viernes deja de castigarte por lo que no lograste» Barrido: carga un saco pesado; en «lograste» lo suelta y
// respira.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tlog = f(11).t("lograste"), Tfin = f(11).t("comienza");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  const suelta = su(tr(t, Tlog - 0.3, Tlog + 0.3));
  k.luzCalida(g, 540, 1100, 800, 0.3 + 0.5 * suelta);
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = k.figura(g, 540, 1800, { ...p.ELLA, cara: k.expresion("cansada", "paz", suelta), pose: k.poseFrente("sostiene", "manos al pecho", suelta), inclina: 0.15 * (1 - suelta), t, esc: 1.3, semilla: 13 });
    const [mx, my] = medio(s);
    p.saco(g, mx, mz(my + 40, 1720, suelta * suelta), 0.9, suelta * 0.4);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
