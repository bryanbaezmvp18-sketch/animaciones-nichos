import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «En el nombre de Jesús, amén.» Zoom: el reencuentro: abraza a su mamá y su papá se une; luz dorada. «AMÉN».
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "zoom";
const T0 = f(14).inicio, Tamen = f(14).t("amen"), FIN = v.duracion;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, FIN, { z0: 1.12, z1: 1.05 });
  k.luzCalida(g, 540, 1000, 1000, 0.8);
  Q(g, t, PA, 860, 1830, 0.95, { cara: "llora", pose: { izq: [-260, 60], der: [122, 272] }, giro: -0.4, inclina: -0.1, luz: 1, semilla: 4 });
  k.abrazoLado(g, t, p.EL, MA, 450, 1830, 1.05, { juntos: 1, caraA: "feliz", caraB: "llora", luz: 1 });
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
