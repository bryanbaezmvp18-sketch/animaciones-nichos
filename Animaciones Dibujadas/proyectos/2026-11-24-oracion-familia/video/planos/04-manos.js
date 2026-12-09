import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Por eso, hoy quiero hacer esta oración contigo.» Destello al detalle: tus manos se juntan para orar junto a una vela.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "destello";
const T0 = f(3).inicio, Tora = f(3).t("oracion"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  const s = mz(1.0, 1.1, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1300); g.scale(s, s); g.translate(-540, -1300);
  p.manosVela(g, t, { junta: tr(t, T0 + 0.1, Tora) });
  g.restore();
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.7 });
}
