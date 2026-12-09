import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «Dios no te creó para vivir la historia de alguien más.» Destello a la biblioteca: sostiene un libro que dice «MI
// HISTORIA»; en «historia» se ilumina.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tcre = f(7).t("creo"), This = f(7).t("historia"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.estanteria(g, t);
  g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, 0, 1080, 1920);
  const luz = su(tr(t, This - 0.3, This + 0.4));
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.ella(g, t, 540, 940, 1.8, { cara: k.expresion("esperanza", "sonrie", su(tr(t, Tcre, This))), pose: "sostiene", luz, semilla: 8 });
    p.libroHistoria(g, t, (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2 - 140, 1.0, luz);
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
