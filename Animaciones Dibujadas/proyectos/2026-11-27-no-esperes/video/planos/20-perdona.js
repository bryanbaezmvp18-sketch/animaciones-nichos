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
// «…perdona cuando sea posible» Barrido: ella y su hermana, distanciadas, se tienden la mano y se reconcilian.
export const desde = (vv) => vv.frase(10).t("perdona");
export const entrada = "barrido";
const T0 = f(10).t("perdona"), Tfin = f(10).t("y");
export function dibuja(g, t) {
  calido(g);
  const u = su(tr(t, T0, Tfin));
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    p.quien(g, t, p.HERMANA, mz(860, 740, u), 1800, 1.1, { cara: k.expresion("triste", "sonrie", u), pose: "mano extendida", giro: -0.5, semilla: 17 });
    p.quien(g, t, p.ELLA, mz(220, 340, u), 1800, 1.1, { cara: k.expresion("triste", "sonrie", u), pose: "mano extendida", giro: 0.5, semilla: 2 });
    k.brillo(g, 540, 1350, 200, "255,214,150", su(tr(t, Tfin - 0.5, Tfin)));
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
