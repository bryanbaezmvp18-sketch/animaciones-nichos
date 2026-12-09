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
// «Porque sé que, con tu ayuda, puedo volver a levantarme.» Barrido: de rodillas en el suelo, una mano de luz baja y en
// «levantarme» se pone de pie.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "barrido";
const T0 = f(13).inicio, Tayu = f(13).t("ayuda"), Tlev = f(13).t("levantarme"), Tfin = f(14).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2418", "#0e0806");
  const u = su(tr(t, Tlev - 0.4, Tlev + 0.3));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.5 + 0.4 * u);
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    m.manoLuz(g, 700, 1100, 1.0, -2.7, su(tr(t, T0 + 0.2, Tayu)));
    dos(g, u, () => p.el(g, t, 520, 1780, 1.2, { postura: "arrodillada", cara: "cansada", pose: { izq: [-122, 272], der: [200, -60] }, giro: 0.2, semilla: 17 }), () => p.el(g, t, 520, 1780, 1.2, { cara: "esperanza", pose: k.poseFrente({ izq: [-122, 272], der: [200, -60] }, "en la cintura", su(tr(t, Tlev + 0.2, Tfin))), luz: 1, giro: 0.2, semilla: 17 }));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
