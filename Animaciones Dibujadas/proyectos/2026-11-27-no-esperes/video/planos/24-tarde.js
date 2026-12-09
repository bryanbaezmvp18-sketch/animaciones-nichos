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
const CEL = { izq: [-40, 150], der: [40, 150] };
// «No esperes a que sea demasiado tarde para demostrar tu amor. Amén.» Zoom: vuelve el abrazo del principio, ahora con su
// mamá aquí, bañadas en luz dorada. «AMÉN».
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "zoom";
const T0 = f(12).inicio, Tamo = f(12).t("amor"), Tamen = f(13).inicio, FIN = v.duracion;
export function dibuja(g, t) {
  calido(g);
  k.luzCalida(g, 540, 1000, 1000, 0.6 + 0.4 * su(tr(t, Tamo - 0.3, Tamo + 0.3)));
  zoomEn(g, 540, 1100, mz(1.12, 1.25, su(tr(t, T0, FIN))), () => p.abrazoLado(g, t, p.ELLA, p.MAMA, 540, 1820, 1.35, { juntos: 1, caraA: "feliz", caraB: "paz", luz: 1 }));
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.6, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
