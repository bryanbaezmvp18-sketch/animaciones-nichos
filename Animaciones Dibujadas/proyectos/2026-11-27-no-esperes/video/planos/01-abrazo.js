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
const CEL = { izq: [-40, 150], der: [40, 150] };
// «¿Y si la última vez que abrazaste a esa persona que tanto amas…» Fotograma 0: ella abraza a su mamá, las dos con los
// ojos cerrados, en paz.
export const desde = 0;
const Tabr = f(1).t("abrazaste"), Tfin = f(1).t("fue");
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1100, mz(1.0, 1.15, su(tr(t, 0, Tfin))) * k.golpeZoom(t, Tabr, 0.04), () => p.abrazoLado(g, t, p.ELLA, p.MAMA, 540, 1820, 1.35, { juntos: su(tr(t, 0, Tabr + 0.3)), caraA: "paz", caraB: "paz" }));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.6 });
}
