import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const manana = (g) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#f6c890"); bg.addColorStop(1, "#7a4a30"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); k.luzCalida(g, 540, 800, 1000, 0.7); };
const ESPOSO = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSO, ...o, t, esc });
const HIJA = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…dame sabiduría para tomar buenas decisiones» Barrido: en un cruce de caminos, uno se ilumina; ella lo señala y sonríe.
export const desde = (vv) => vv.frase(5).t("dame");
export const entrada = "barrido";
const T0 = f(5).t("dame"), Tdec = f(5).t("decisiones"), Tfin = f(5).t("y");
export function dibuja(g, t) {
  const el = su(tr(t, Tdec - 0.5, Tdec + 0.2));
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    p.cruce(g, t, el);
    p.ellaPie(g, t, 360, 1830, 1.0, { cara: k.expresion("preocupada", "sonrie", el), pose: k.poseFrente("abajo", { izq: [-122, 272], der: [300, -60] }, el), giro: 0.3, luz: el, semilla: 9 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
