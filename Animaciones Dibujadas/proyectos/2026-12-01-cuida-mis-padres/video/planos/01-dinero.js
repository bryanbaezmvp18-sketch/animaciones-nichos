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
// «Hay hijos que tienen dinero para enviar a casa,» Fotograma 0: de noche en su cuarto de trabajo, envía dinero a sus padres
// desde el celular; «Enviado».
export const desde = 0;
const Tenv = f(1).t("enviar"), Tfin = f(1).t("pero");
export function dibuja(g, t) {
  p.fondo(g, "oficina-noche", t, 0, Tfin, { z0: 1.05, z1: 1.12, oscuro: 0.4 });
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, 0, Tfin))), () => p.envio(g, t, 540, 1150, 1.2, tr(t, 0.2, Tenv + 0.6)));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
