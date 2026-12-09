import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «…sanar tus heridas» Barrido al primer plano: sostiene su corazón agrietado; una mano de luz lo cubre y se cura con oro.
export const desde = (vv) => vv.frase(9).t("sanar");
export const entrada = "barrido";
const T0 = f(9).t("sanar"), Ther = f(9).t("heridas"), Tfin = f(9).t("encontrar");
export function dibuja(g, t) {
  p.oscuro(g, "#2a1614", "#080505");
  const sana = su(tr(t, Ther - 0.2, Tfin));
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 860, 1.9, { cara: k.expresion("triste", "paz", sana), pose: "sostiene", luz: sana, semilla: 16 });
    p.corazon(g, t, medio(s)[0], medio(s)[1] - 120, 110, { grietas: 1, oro: sana, brillo: 0.4 + 0.5 * sana });
    m.manoLuz(g, medio(s)[0] + 30, medio(s)[1] - 300, 0.7, 2.9, su(tr(t, T0, Ther)));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
