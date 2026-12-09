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
// «…y que mi orgullo nunca sea más grande que mi amor.» Barrido: se quita una corona dorada (su orgullo) y la deja caer; en
// «amor» un corazón de luz brilla en sus manos.
export const desde = (vv) => vv.frase(10).t("y");
export const entrada = "barrido";
const T0 = f(10).t("y"), Torg = f(10).t("orgullo"), Tamo = f(10).t("amor"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  calido(g);
  const quita = su(tr(t, Torg, Torg + 0.6)), amor = su(tr(t, Tamo - 0.3, Tamo + 0.3));
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 900, 1.8, { cara: k.expresion("neutra", "sonrie", amor), pose: k.poseFrente({ izq: [-60, -150], der: [60, -150] }, "sostiene", quita), luz: amor, semilla: 16 });
    p.corona(g, s.cabeza[0] + quita * 300, s.cabeza[1] - 110 + quita * quita * 900, 1.3, 1 - su(tr(quita, 0.7, 1)));
    p.corazonLuz(g, medio(s)[0], medio(s)[1] - 80, 60, { al: amor });
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
