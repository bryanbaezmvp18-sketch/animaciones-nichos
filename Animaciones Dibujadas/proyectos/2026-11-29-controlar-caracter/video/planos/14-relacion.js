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
// «No permitas que un momento de enojo destruya una relación que tardé años en construir.» Destello: la casa de ladrillos de
// su familia empieza a agrietarse y a caer… y unas manos de luz la sostienen.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Tdes = f(8).t("destruya"), Tcon = f(8).t("construir"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  const cae = su(tr(t, Tdes - 0.3, Tdes + 0.5)) * 0.25 * (1 - su(tr(t, Tdes + 0.5, Tcon)));
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tdes, 0.04), () => {
    p.ruinas(g, t, 1 - cae, { cielo: 0.3 });
    const s = su(tr(t, Tdes + 0.2, Tdes + 0.8));
    m.manoLuz(g, 60, 1400, 1.8, 1.2, s); m.manoLuz(g, 1020, 1400, 1.8, -1.2, s);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
