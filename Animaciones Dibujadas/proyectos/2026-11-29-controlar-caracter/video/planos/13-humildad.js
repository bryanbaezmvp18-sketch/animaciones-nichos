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
// «…y humildad para reconocer cuando me equivoco.» Barrido: baja la cabeza con la mano en el pecho y reconoce su error; su
// esposa se suaviza.
export const desde = (vv) => vv.frase(7).t("y");
export const entrada = "barrido";
const T0 = f(7).t("y"), Tequ = f(7).t("equivoco"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  calido(g);
  const u = su(tr(t, Tequ - 0.4, Tequ + 0.4));
  zoomEn(g, 540, 1150, mz(1.05, 1.15, su(tr(t, T0, Tfin))), () => {
    ESP(g, t, 770, 1900, 1.35, { cara: k.expresion("preocupada", "sonrie", u), pose: "manos al pecho", giro: -0.45, semilla: 3 });
    p.el(g, t, 320, 1900, 1.35, { cara: { triste: 0.6, baja: 0.8, sonrisa: -0.1 }, habla: su(tr(t, T0 + 0.5, Tequ + 0.3)) * 0.5, pose: "mano al pecho", inclina: 0.15, giro: 0.45, semilla: 12 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
