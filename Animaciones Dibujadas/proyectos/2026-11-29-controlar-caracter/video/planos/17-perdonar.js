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
// «…que mi corazón aprenda a perdonar» Barrido: abre las manos y suelta una paloma de luz.
export const desde = (vv) => vv.frase(10).t("corazon") - 0.2;
export const entrada = "barrido";
const T0 = f(10).t("corazon") - 0.2, Tper = f(10).t("perdonar"), Tfin = f(10).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a30", "#0e0a0c");
  k.luzCalida(g, 540, 700, 900, 0.6);
  const abre = su(tr(t, Tper - 0.3, Tper + 0.2));
  zoomEn(g, 540, 1200, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    p.elCara(g, t, 540, 960, 1.7, { cara: k.expresion("ora", "paz", abre), pose: k.poseFrente("orando", "brazos abiertos", abre), luz: abre, semilla: 15 });
    const vu = tr(t, Tper - 0.1, Tfin + 0.4);
    p.paloma(g, t, mz(540, 780, su(vu)), mz(1180, 520, su(vu)), 1.1, abre);
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
