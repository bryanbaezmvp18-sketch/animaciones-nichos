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
// «No esperes a extrañar una voz para darte cuenta de cuánto significaba para ti.» Barrido: escucha un audio de su mamá
// con los ojos cerrados; las ondas de su voz brillan y ella sonríe.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tvoz = f(8).t("voz"), Tsig = f(8).t("significaba"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  const u = su(tr(t, Tvoz - 0.2, Tvoz + 0.4));
  k.luzCalida(g, 540, 1000, 900, 0.3 + 0.5 * u);
  zoomEn(g, 540, 1000, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 900, 2.1, { cara: k.expresion("ora", "paz", su(tr(t, Tsig - 0.3, Tsig + 0.3))), pose: { izq: [-122, 272], der: [60, -110] }, semilla: 12 });
    g.fillStyle = "#0c0c10"; g.save(); g.translate(s.manoDer[0] - 20, s.manoDer[1] - 10); g.rotate(-0.3); k.redondo(g, -26, -60, 52, 110, 10); g.fill(); g.restore();
    p.ondasVoz(g, t, 540, 1520, 720, u);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
