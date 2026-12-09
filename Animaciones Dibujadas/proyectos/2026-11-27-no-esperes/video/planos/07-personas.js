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
// «…las personas que Dios ha puesto en nuestras vidas.» Destello: toda su familia junta, con luz: los abuelos, papá, mamá,
// su esposo y su hija; suben corazones.
export const desde = (vv) => vv.frase(3).t("personas") - 0.1;
export const entrada = "destello";
const T0 = f(3).t("personas") - 0.1, Tdio = f(3).t("dios"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  calido(g);
  k.rayosLuz(g, t, 540, -200, 0, 800, 1700, 0.6 * su(tr(t, Tdio - 0.3, Tdio + 0.4)));
  zoomEn(g, 540, 1300, mz(1.05, 1.0, su(tr(t, T0, Tfin))), () => {
    const L = [[p.ABUELO, 110, 0.72, 0.5], [p.ABUELA, 960, 0.7, -0.5], [p.PAPA, 280, 0.82, 0.35], [p.MAMA, 800, 0.8, -0.35], [p.ESPOSO, 430, 0.86, 0.2]];
    L.forEach(([P, x, e, gi], i) => p.quien(g, t, P, x, 1760, e, { cara: "feliz", pose: "manos al pecho", giro: gi, semilla: 10 + i }));
    p.quien(g, t, p.ELLA, 640, 1790, 0.86, { cara: "feliz", pose: "brazos abiertos", giro: -0.1, luz: 1, semilla: 2 });
    p.quien(g, t, p.HIJA, 540, 1830, 0.82, { cara: "ríe", pose: "brazos abiertos", semilla: 9 });
    p.corazonesSuben(g, t, 540, 1100, tr(t, T0 + 0.2, Tfin));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
