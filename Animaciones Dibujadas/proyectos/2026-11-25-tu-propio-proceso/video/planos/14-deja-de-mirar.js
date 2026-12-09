import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «Deja de mirar cuánto han avanzado los demás» Barrido al primer plano: mira el celular; en «demás» lo baja, la luz azul se
// apaga y respira en paz.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tdem = f(8).t("demas"), Tfin = f(8).t("comienza");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  const baja = su(tr(t, Tdem - 0.4, Tdem + 0.3));
  k.luzCalida(g, 540, 1000, 900, 0.5 * baja);
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 900, 2.3, { cara: k.expresion("cansada", "paz", baja), pose: k.poseFrente(CEL, "manos al pecho", baja), semilla: 9 });
    if (baja < 0.98) { g.save(); g.globalAlpha = 1 - baja; p.celular(g, (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2 - 90 + baja * 300, 2.2); g.restore(); }
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
