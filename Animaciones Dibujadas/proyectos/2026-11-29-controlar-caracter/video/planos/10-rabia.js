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
// «…y esas veces en las que permito que la rabia sea más fuerte que mi paciencia.» Barrido: la balanza: las piedras de la
// rabia pesan más que los corazones de la paciencia. «RABIA» / «PACIENCIA».
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "barrido";
const T0 = f(5).t("y"), Trab = f(5).t("rabia"), Tpac = f(5).t("paciencia"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  tenso(g);
  const inc = -su(tr(t, Trab - 0.2, Trab + 0.5)) + Math.sin(t * 6) * 0.02;
  zoomEn(g, 540, 1200, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => p.balanza(g, t, 540, 1050, 1.1, inc));
  k.palabraAnimada(g, "RABIA", 270, 1620, t, Trab - 0.05, { tam: 80, color: "255,120,100" });
  k.palabraAnimada(g, "PACIENCIA", 810, 1500, t, Tpac - 0.05, { tam: 70 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
