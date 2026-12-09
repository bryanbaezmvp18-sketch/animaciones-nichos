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
// «Dejamos para mañana esa llamada,» Barrido al celular: «Mamá llamando…»; su dedo toca «Luego».
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tlla = f(4).t("llamada"), Tfin = f(4).t("ese");
export function dibuja(g, t) {
  p.oscuro(g, "#1a1626", "#06060a");
  const toca = tr(t, Tlla - 0.2, Tlla + 0.3);
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    p.celularGrande(g, t, 540, 1150, 1.25, toca < 0.6 ? "llamada" : "perdida", toca);
    const d = su(tr(toca, 0, 0.5)) * (1 - su(tr(toca, 0.5, 1)));
    g.save(); g.translate(mz(700, 395, d), mz(1900, 1540, d)); g.rotate(-0.5); g.fillStyle = "#c48a62"; k.redondo(g, -40, -170, 80, 230, 40); g.fill(); g.restore();
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
