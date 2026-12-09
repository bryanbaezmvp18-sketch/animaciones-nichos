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
// «Señor, transforma mi carácter sin apagar mi esencia, y haz de mí alguien que transmita tu amor.» Destello: una luz cálida
// lo envuelve sin borrarlo; de su pecho la luz llega a su esposa y a su hija; suben corazones.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "destello";
const T0 = f(13).inicio, Tesc = f(13).t("esencia"), Tamo = f(13).t("amor"), Tfin = f(14).inicio;
export function dibuja(g, t) {
  calido(g);
  const u = su(tr(t, T0 + 0.3, Tesc)), am = su(tr(t, Tesc, Tamo + 0.3));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1700, 0.6 * u);
  zoomEn(g, 540, 1300, mz(1.05, 1.0, su(tr(t, T0, Tfin))), () => {
    ESP(g, t, 800, 1800, 1.0, { cara: k.expresion("sonrie", "feliz", am), pose: "manos al pecho", giro: -0.4, luz: am, semilla: 3 });
    HIJ(g, t, 960, 1820, 0.8, { cara: k.expresion("sonrie", "ríe", am), pose: "manos al pecho", giro: -0.4, luz: am, semilla: 4 });
    const s = p.el(g, t, 360, 1800, 1.1, { cara: "paz", pose: "brazos abiertos", luz: u, giro: 0.3, semilla: 19 });
    k.brillo(g, s.pecho[0], s.pecho[1], 400, "255,214,150", u);
    p.corazonesSuben(g, t, 640, 1300, tr(t, Tesc, Tfin + 0.4));
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
