import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const tenso = (g) => { p.oscuro(g, "#3a1c1c", "#0e0606"); };
const ESP = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSA, ...o, t, esc });
const HIJ = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const GRITA = { izq: [-160, 100], der: [260, 20] };
// «En el nombre de Jesús, amén.» Zoom al atardecer: la familia junta y en paz. «AMÉN».
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "zoom";
const T0 = f(14).inicio, Tamen = f(14).t("amen"), FIN = v.duracion;
export function dibuja(g, t) {
  const c = { x: 540, y: 1280, z: mz(1.15, 1.05, su(tr(t, T0, FIN))) };
  p.amanecer(g, t, c, 0.9);
  p.conCam(g, c, (g) => {
    p.abrazoLado(g, t, p.EL, p.ESPOSA, 470, 1730, 1.05, { juntos: 1, caraA: "feliz", caraB: "feliz", luz: 1 });
    HIJ(g, t, 760, 1760, 0.85, { cara: "ríe", pose: "brazos abiertos", luz: 1, semilla: 4 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
