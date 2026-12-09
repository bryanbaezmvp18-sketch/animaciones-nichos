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
// «…y terminamos hiriendo precisamente a las personas que más amamos.» Barrido: su esposa abraza a su hija, las dos lloran;
// en el suelo se abre una grieta entre ellas y él.
export const desde = (vv) => vv.frase(2).t("y");
export const entrada = "barrido";
const T0 = f(2).t("y"), Thir = f(2).t("hiriendo"), Tama = f(2).t("amamos"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.abrazoLado(g, t, p.ESPOSA, p.HIJA, 720, 1800, 1.05, { juntos: 1, caraA: "llora", caraB: "llora" });
    p.el(g, t, 200, 1800, 0.95, { cara: k.expresion({ enojo: 0.6 }, "sorpresa", su(tr(t, Tama - 0.3, Tfin))), pose: "abajo", giro: 0.45, semilla: 2 });
    p.grieta(g, 440, 1700, 1900, su(tr(t, Thir, Tama + 0.3)));
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
