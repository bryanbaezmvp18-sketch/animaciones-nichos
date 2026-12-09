import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as mi from "../miedo.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// «¿Recuerdas aquella noche…» Fotograma 0: de noche, sentada al borde de la cama, sola; llueve en la ventana.
export const desde = 0;
const Tnoc = f(1).t("noche"), Tfin = f(1).t("lloraste");
export function dibuja(g, t) {
  zoomEn(g, 540, 1300, mz(1.0, 1.12, su(tr(t, 0, Tfin))) * k.golpeZoom(t, Tnoc, 0.04), () => {
    p.camaNoche(g, t, 0.6);
    p.ella(g, t, 420, 1180, 1.15, { postura: "sentada", silla: false, cara: k.expresion("cansada", "triste", su(tr(t, 0.3, Tfin))), semilla: 2 });
  });
  g.save(); g.beginPath(); g.rect(620, 520, 340, 440); g.clip(); p.lluvia(g, t, 1); g.restore();
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(120,140,200,0.35)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
