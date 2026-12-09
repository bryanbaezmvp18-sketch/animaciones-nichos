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
// «…levantamos la voz» Zoom: grita; las ondas rojas del grito llenan la pantalla y todo tiembla.
export const desde = (vv) => vv.frase(2).t("levantamos");
export const entrada = "zoom";
const T0 = f(2).t("levantamos"), Tvoz = f(2).t("voz"), Tfin = f(2).t("y");
export function dibuja(g, t) {
  tenso(g);
  const tiembla = Math.sin(t * 50) * 8 * su(tr(t, Tvoz - 0.2, Tvoz + 0.1));
  g.save(); g.translate(tiembla, 0);
  const s = p.elCara(g, t, 540, 1050, 2.0, { cara: { enojo: 1, sonrisa: -0.5, abre: 0.9 }, pose: { izq: [-200, 60], der: [200, 60] }, semilla: 6 });
  p.grito(g, t, s.boca[0], s.boca[1], 1);
  g.restore();
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
