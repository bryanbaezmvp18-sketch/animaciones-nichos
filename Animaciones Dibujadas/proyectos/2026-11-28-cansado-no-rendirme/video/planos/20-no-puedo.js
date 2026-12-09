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
const noche = (g) => { p.oscuro(g, "#1c1a2a", "#05050a"); };
const luzArriba = (g, t, a) => { k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * a); k.luzCalida(g, 540, 600, 900, 0.8 * a); };
// «Señor, si hoy no puedo con todo,» Barrido al camino del amanecer: quieto, cansado, con el peso sobre los hombros.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "barrido";
const T0 = f(13).inicio, Tfin = f(13).t("ayudame");
const X = 140;
export function dibuja(g, t) {
  const c = { x: X + 80, y: pu.yCamino(X) - 280, z: mz(1.3, 1.2, su(tr(t, T0, Tfin))) };
  pu.camino(g, t, c, 0.5, (g) => { const P = k.conVida(k.postura("de pie", null, 0, { torso: 0.2, cuello: 0.3 }), t, 2); k.persona(g, X, pu.yCamino(X) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t, triste: 0.7 }); });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
