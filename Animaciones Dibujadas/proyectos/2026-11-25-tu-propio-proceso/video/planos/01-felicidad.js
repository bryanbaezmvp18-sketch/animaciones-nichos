import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «¿Y si te dijera que estás perdiendo tu felicidad…» Fotograma 0: de noche, la cara iluminada por el celular; en
// «felicidad» la cámara golpea y se entristece.
export const desde = 0;
const Tfel = f(1).t("felicidad"), Tfin = f(1).t("comparar");
export function dibuja(g, t) {
  p.camaNoche(g, t, 0.3); g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(0, 0, 1080, 1920);
  zoomEn(g, 540, 1000, mz(1.0, 1.1, su(tr(t, 0, Tfin))) * k.golpeZoom(t, Tfel, 0.05), () => {
    const s = p.ella(g, t, 540, 900, 2.3, { cara: k.expresion("cansada", "triste", su(tr(t, Tfel - 0.2, Tfel + 0.5))), pose: CEL, semilla: 2 });
    p.celular(g, (s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2 - 90, 2.2);
    k.luzCalida(g, 540, 900, 600, 0.5, "140,180,255");
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
