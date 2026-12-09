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
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…y seguir adelante cuando sentías que ya no podías más.» Barrido al camino bajo la lluvia: camina contra el viento,
// despacio, sin rendirse.
export const desde = (vv) => vv.frase(3).t("y");
export const entrada = "barrido";
const T0 = f(3).t("y"), Tfin = f(4).inicio;
const xEn = (t) => mz(-40, 200, tr(t, T0, Tfin));
export function dibuja(g, t) {
  const x = xEn(t), c = { x: x + 120, y: pu.yCamino(x) - 300, z: 1.05 };
  pu.camino(g, t, c, 0.15, (g) => { const P = k.postura(k.andando((t - T0) * 4.5, 0.8), null, 0, { torso: 0.25, cuello: 0.2 }); k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t, triste: 0.7 }); });
  p.lluvia(g, t, 1);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
