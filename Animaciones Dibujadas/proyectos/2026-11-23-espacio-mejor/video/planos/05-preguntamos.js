import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as re from "../recuerdos.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const SENTADA_FOTO = k.postura("sentada", null, 0, { brazoA: 0.6, codoA: 0.2, brazoB: 0.55, codoB: 0.25, cuello: 0.45, torso: 0.2 });
// «Y nos preguntamos entre lágrimas: «Señor,» Corte: arrodillada junto a la cama, llorando; en «Señor» mira arriba.
export const desde = (vv) => vv.frase(3).inicio;
const T0 = f(3).inicio, Tlag = f(3).t("lagrimas"), Tsen = f(3).t("senor"), Tfin = f(3).t("por");
const P0 = k.postura("arrodillada"), CAD = [330, 1640 - k.alturaCadera(P0)];
const cam = (t) => ({ x: mz(250, 280, su(tr(t, T0, Tfin))), y: mz(1300, 1220, su(tr(t, T0, Tfin))), z: mz(1.35, 1.6, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  co.escenaCuarto(g, t, c, { P: k.postura("arrodillada", "orando arriba", su(tr(t, Tsen - 0.3, Tsen + 0.3))), cadera: CAD, mira: -1, luna: 0.6, oscuro: 0.15, triste: 1, extra(g, s) {
    m.manosJuntas(g, s.manoA[0] - 8, s.manoA[1] + 6, 0.95);
    for (let i = 0; i < 3; i++) { const u = ((t - T0 + i * 0.6) % 1.8) / 1.8; g.fillStyle = `rgba(215,232,250,${0.9 * (1 - u)})`; g.beginPath(); g.ellipse(s.ojo[0] + 4, s.ojo[1] + 12 + u * 110, 5, 8, 0, 0, Math.PI * 2); g.fill(); }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4 });
}
