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
// «…eso no significa que hayas sido débil.» Barrido: ella de pie, firme, con la luz en la cara; en «débil» la cámara golpea.
export const desde = (vv) => vv.frase(7).t("eso");
export const entrada = "barrido";
const T0 = f(7).t("eso"), Tdeb = f(7).t("debil"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2418", "#0e0806");
  const u = su(tr(t, T0, Tdeb + 0.3));
  k.luzCalida(g, 540, 1000, 900, 0.5 + 0.4 * u);
  zoomEn(g, 540, 1300, mz(1.0, 1.12, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tdeb, 0.05), () => p.ellaPie(g, t, 540, 1800, 1.3, { cara: k.expresion("triste", "esperanza", u), pose: k.poseFrente("abajo", "en la cintura", u), luz: u, semilla: 8 }));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
