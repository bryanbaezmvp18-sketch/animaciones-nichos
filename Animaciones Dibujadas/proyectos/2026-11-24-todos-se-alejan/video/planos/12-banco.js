import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// una cámara cenital (con giro): { x, y, z, rot }
const camArriba = (g, c) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); g.save(); g.translate(540, 960); g.rotate(c.rot || 0); g.scale(c.z, c.z); g.translate(-c.x, -c.y); };
// «…sino para reencontrarte con Dios y contigo mismo.» Destello: un banco bajo las estrellas; en «Dios» una figura de
// luz se sienta a su lado; en «contigo mismo» se lleva la mano al pecho y sonríe.
export const desde = "sino";
export const entrada = "destello";
const T0 = f(8).t("sino"), Tree = f(8).t("reencontrarte"), Tdios = f(8).t("dios"), Tcon = f(8).t("contigo"), Tfin = f(9).inicio;
const LUZ = { ...k.ROPA, chaqueta: "#ffd9a0", chaqueta2: "#f2b46a", claro: "#fff2d6", pantalon: "#f2b46a", pantalon2: "#d98a3e", piel: "#ffe2b0", piel2: "#f2b46a", pelo: "#ffd9a0", zapato: "#ffe2b0" };
export function dibuja(g, t) {
  const s = mz(1.0, 1.1, su(tr(t, T0, Tfin)));
  p.contrapicado(g, t, 0, 0, false);
  g.save(); g.translate(540, 1200); g.scale(s, s); g.translate(-540, -1200);
  const bg = g.createLinearGradient(0, 1500, 0, 1920); bg.addColorStop(0, "#0e0c10"); bg.addColorStop(1, "#050405"); g.fillStyle = bg; g.fillRect(0, 1480, 1080, 600);
  g.fillStyle = "#2a1c14"; g.fillRect(200, 1380, 680, 22); g.fillRect(210, 1310, 660, 16); g.fillRect(230, 1402, 16, 100); g.fillRect(834, 1402, 16, 100);
  const luz = su(tr(t, Tdios - 0.3, Tdios + 0.5)), pecho = su(tr(t, Tcon - 0.2, Tcon + 0.4));
  k.luzCalida(g, 640, 1250, 700, 0.7 * luz);
  const P = k.conVida(k.postura("sentada", null, 0, { brazoA: -0.2 * pecho, codoA: 1.3 * pecho, cuello: -0.2 * luz }), t, 4);
  k.persona(g, 360, 1385, P, { esc: 0.8, t, triste: 1 - pecho });
  if (luz > 0) { k.brillo(g, 690, 1230, 420, "255,226,170", 0.8 * luz); g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.55 * luz; k.persona(g, 700, 1385, k.postura("sentada"), { esc: 0.8, t, mira: -1, ropa: LUZ, sombra: false, ojos: 1 }); g.restore(); }
  g.restore();
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
