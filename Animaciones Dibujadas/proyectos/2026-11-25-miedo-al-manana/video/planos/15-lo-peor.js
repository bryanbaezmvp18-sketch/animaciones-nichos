import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Así que deja de imaginar solamente lo peor.» Barrido al primer plano: una nube oscura de tormenta sobre su cabeza; en
// «peor» niega con la cabeza y la nube se deshace.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tima = f(8).t("imaginar"), Tpeo = f(8).t("peor"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  oscuro(g, "#1c1a24", "#06060a");
  const sale = su(tr(t, Tpeo - 0.2, Tfin));
  const niega = Math.sin((t - Tpeo + 0.3) * 18) * 0.35 * Math.max(0, 1 - Math.abs(t - Tpeo) / 0.45);
  k.luzCalida(g, 540, 1100, 800, 0.2 + 0.5 * sale);
  const s = p.ella(g, t, 540, 1080, 2.5, { cara: k.expresion("preocupada", "paz", sale), giro: niega, semilla: 9 });
  p.nubeOscura(g, t, s.cabeza[0], s.cabeza[1] - 330 - sale * 200, 210 * (1 - 0.5 * sale), su(tr(t, T0, T0 + 0.4)) * (1 - sale), Math.max(0, 1 - Math.abs(t - Tima) / 0.1));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
