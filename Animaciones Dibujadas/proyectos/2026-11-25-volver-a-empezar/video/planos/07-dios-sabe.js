import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «…solo Dios sabe cuánto te cuesta seguir adelante.» Barrido: sola de noche en su cuarto, se le cae la sonrisa y llora;
// en «Dios» una mano de luz se posa en su hombro.
export const desde = (vv) => vv.frase(3).t("solo");
export const entrada = "barrido";
const T0 = f(3).t("solo"), Tdio = f(3).t("dios"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  const luz = su(tr(t, Tdio - 0.2, Tdio + 0.5));
  zoomEn(g, 540, 1250, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => {
    p.camaNoche(g, t, 0.5);
    const s = p.ella(g, t, 460, 1170, 1.15, { postura: "sentada", silla: false, cara: k.expresion("llora", "paz", 0.5 * su(tr(t, Tdio + 0.5, Tfin))), pose: "manos al pecho", luz, semilla: 10 });
    m.manoLuz(g, s.hombros[1][0] + 30, s.hombros[1][1] - 50, 0.7, 2.6, luz);
    k.luzCalida(g, s.hombros[1][0], s.hombros[1][1], 500, 0.7 * luz);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
