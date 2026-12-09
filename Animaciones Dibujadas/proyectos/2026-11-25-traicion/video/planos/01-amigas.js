import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «¿Sabes qué es lo más doloroso de una traición?» Fotograma 0: ella y su amiga, juntas y sonrientes; poco a poco la cara
// de la amiga se enfría y mira hacia otro lado.
export const desde = 0;
const Tdol = f(1).t("doloroso"), Tfin = f(1).t("traicion");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a20", "#100a08");
  k.luzCalida(g, 540, 1000, 900, 0.7);
  const u = su(tr(t, Tdol - 0.3, Tfin));
  zoomEn(g, 540, 1100, mz(1.0, 1.12, su(tr(t, 0, Tfin))), () => {
    p.amiga(g, t, 690, 1800, 1.35, { cara: k.expresion("sonrie", { enojo: 0.5, sonrisa: -0.1 }, u), pose: "abajo", giro: mz(-0.3, 0.6, u), semilla: 3 });
    p.ellaPie(g, t, 390, 1800, 1.35, { cara: "feliz", pose: "abajo", giro: 0.3, semilla: 2 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
