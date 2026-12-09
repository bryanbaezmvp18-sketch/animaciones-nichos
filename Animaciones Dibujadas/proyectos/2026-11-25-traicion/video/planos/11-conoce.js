import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «Dios conoce tu corazón y sabe que tus intenciones fueron sinceras.» Destello: arrodillada bajo la luz; su corazón brilla
// de oro en el pecho.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Tcor = f(8).t("corazon"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c18", "#08060a");
  k.rayosLuz(g, t, 540, -200, 0, 600, 1500, 0.8); k.luzCalida(g, 540, 300, 700, 0.9);
  zoomEn(g, 540, 1300, mz(1.05, 1.35, su(tr(t, T0, Tfin))), () => {
    const s = k.figura(g, 540, 1760, { ...p.ELLA, postura: "arrodillada", cara: "ora arriba", pose: "manos al pecho", t, esc: 1.3, luz: 1, semilla: 9 });
    const u = su(tr(t, Tcor - 0.3, Tcor + 0.4));
    k.brillo(g, s.pecho[0], s.pecho[1] - 20, 300, "255,214,150", u);
    p.corazonLuz(g, s.pecho[0], s.pecho[1] - 20, 40, { al: u });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
