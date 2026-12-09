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
// «…estoy orgulloso de ti.» Zoom: aparecen las palabras de oro «ESTOY ORGULLOSO DE TI»; ella levanta la vista y sonríe.
export const desde = (vv) => vv.frase(1).t("estoy");
export const entrada = "zoom";
const T0 = f(1).t("estoy"), Torg = f(1).t("orgulloso"), Tti = f(1).t("ti"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  calido(g);
  const u = su(tr(t, Torg - 0.2, Tti + 0.3));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.6 * u);
  zoomEn(g, 540, 1100, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.ella(g, t, 540, 1200, 1.6, { cara: k.expresion("sorpresa", "feliz", u), pose: k.poseFrente("abajo", "manos al pecho", u), luz: u, semilla: 3 }));
  k.palabraAnimada(g, "ESTOY", 540, 760, t, T0 - 0.05, { tam: 100 });
  k.palabraAnimada(g, "ORGULLOSO", 540, 880, t, Torg - 0.05, { tam: 120 });
  k.palabraAnimada(g, "DE TI", 540, 1000, t, Tti - 0.1, { tam: 110 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
