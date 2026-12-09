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
// «A veces hablamos sin pensar,» Barrido al primer plano: habla deprisa, con el ceño fruncido.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tfin = f(2).t("levantamos");
export function dibuja(g, t) {
  tenso(g);
  zoomEn(g, 540, 1000, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => p.elCara(g, t, 540, 960, 2.4, { cara: { enojo: 0.8, sonrisa: -0.3 }, habla: 1, pose: { izq: [-122, 272], der: [180, 0] }, semilla: 5 }));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
