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
// «Tú sabes cuántas veces he sonreído mientras por dentro estaba llorando.» Barrido al espejo: su reflejo sonríe… y en
// «llorando» el reflejo llora.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tson = f(3).t("sonreido"), Tllo = f(3).t("llorando"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  zoomEn(g, 540, 1000, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => p.espejo(g, t, 540, 960, 600, 840, (g) => {
    p.elCara(g, t, 540, 900, 1.7, { cara: k.expresion("sonrie", "llora", su(tr(t, Tllo - 0.6, Tllo + 0.2))), pose: "abajo", semilla: 5 });
    g.fillStyle = "rgba(60,40,60,0.2)"; g.fillRect(0, 0, 1080, 1920);
  }));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
