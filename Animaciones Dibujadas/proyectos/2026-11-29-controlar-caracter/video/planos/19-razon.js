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
// «Porque no quiero tener siempre la razón… quiero aprender a ser una mejor persona.» Zoom: deja caer un letrero que dice
// «TENGO RAZÓN» y abre los brazos a su hija, que corre a abrazarlo.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "zoom";
const T0 = f(11).inicio, Traz = f(11).t("razon"), Tmej = f(11).t("mejor"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  calido(g);
  const cae = su(tr(t, Traz, Traz + 0.6)), abre = su(tr(t, Traz + 0.4, Tmej));
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    HIJ(g, t, mz(1000, 720, abre), 1820, 0.95, { cara: "ríe", pose: "brazos abiertos", giro: -0.4, semilla: 4 });
    const s = p.el(g, t, 380, 1800, 1.2, { cara: k.expresion("neutra", "feliz", abre), pose: k.poseFrente("sostiene", "brazos abiertos", abre), giro: 0.3, luz: abre, semilla: 17 });
    p.letrero(g, "TENGO RAZÓN", medio(s)[0] + cae * 80, mz(medio(s)[1] - 30, 1760, cae * cae), 0.9, cae * 0.6, 1 - su(tr(cae, 0.8, 1)) * 0.3);
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
