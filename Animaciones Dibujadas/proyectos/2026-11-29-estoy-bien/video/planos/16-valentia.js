import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Cuando el miedo me paralice, dame valentía.» Barrido: cadenas oscuras lo atan; en «valentía» se rompen con luz y él se
// planta firme.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tval = f(10).t("valentia"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1c1a24", "#05050a");
  const r = su(tr(t, Tval - 0.2, Tval + 0.5));
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tval, 0.05), () => {
    const s = p.el(g, t, 540, 1800, 1.2, { cara: k.expresion("preocupada", { enojo: 0.4, sonrisa: 0.1 }, r), pose: k.poseFrente("se abraza", "en la cintura", r), luz: r, semilla: 15 });
    p.cadenas(g, t, 540, s.pecho[1], 300, tr(t, Tval - 0.1, Tval + 0.8));
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
