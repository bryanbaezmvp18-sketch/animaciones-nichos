import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «…y enseñarte a encontrar paz donde antes solo había dolor.» Destello: sentada junto a un lago en calma al amanecer.
export const desde = (vv) => vv.frase(9).t("encontrar");
export const entrada = "destello";
const T0 = f(9).t("encontrar"), Tpaz = f(9).t("paz"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: mz(1300, 1340, su(tr(t, T0, Tfin))), z: mz(1.05, 1.15, su(tr(t, T0, Tfin))) };
  p.lago(g, t, c, 0.7 + 0.3 * su(tr(t, Tpaz - 0.2, Tpaz + 0.5)));
  p.conCam(g, c, (g) => k.figura(g, 540, 1780, { ...p.ELLA, postura: "sentada", silla: false, cara: "paz", pose: "manos al pecho", luz: 1, t, esc: 0.75, semilla: 17 }));
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4 });
}
