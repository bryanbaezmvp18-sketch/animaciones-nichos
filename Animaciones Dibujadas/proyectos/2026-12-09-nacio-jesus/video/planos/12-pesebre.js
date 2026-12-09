import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y fue acostado en un pesebre!» Fundido: el Niño en el pesebre de paja, con su aureola; los animales se acercan a mirarlo.
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "fundido";
const T0 = f(5).t("y"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3424", "#120a06");
  k.luzCalida(g, 540, 1300, 800, 0.9);
  p.zoomEn(g, 540, 1350, mz(1.0, 1.12, u(t)), () => {
    k.objeto(g, "burro", mz(-100, 200, ap(t, T0, Tfin)), 1250, 2.6);
    k.objeto(g, "oveja", mz(1180, 880, ap(t, T0, Tfin)), 1520, 2.0);
    k.objeto(g, "pesebre", 540, 1500, 3.0);
    k.brillo(g, 520, 1340, 220, "255,240,200", 0.7);
    g.save(); g.strokeStyle = "rgba(255,226,150,0.8)"; g.lineWidth = 6; g.beginPath(); g.ellipse(470, 1310, 70, 70, 0, 0, Math.PI * 2); g.stroke(); g.restore();
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.4 });
}
