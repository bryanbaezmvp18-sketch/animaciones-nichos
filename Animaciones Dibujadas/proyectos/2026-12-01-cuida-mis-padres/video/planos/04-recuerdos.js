import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «…el tiempo que dejamos de compartir con quienes más amamos.» Barrido: caen viejas fotos de su infancia con sus padres (su
// cumpleaños, en los hombros de papá, cocinando con mamá).
export const desde = (vv) => vv.frase(2).t("tiempo") - 0.12;
export const entrada = "barrido";
const T0 = f(2).t("tiempo") - 0.12, Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a20", "#100a08");
  k.luzCalida(g, 540, 1100, 900, 0.6);
  zoomEn(g, 540, 1150, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    [[0, 300, 760, -0.15], [1, 760, 1020, 0.12], [2, 380, 1420, 0.08]].forEach(([e, x, y, r], i) => { const a = su(tr(t, T0 + i * 0.6, T0 + i * 0.6 + 0.5)); p.polaroid(g, t, x, y - (1 - a) * 300, 1.25, e, r, a); });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.6 });
}
