// «Ella sabía cuál era mi verdadero destino.» Otro recuerdo en sepia: la madre, llorando, mece a su bebé junto a la
// caja negra; de la caja sale un humo con forma de criatura.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(12).inicio;
export const entrada = "fundido";
const T0 = m.f(12).inicio, Td = m.f(12).t("verdadero"), Tfin = m.f(13).inicio;
const CUARTO = m.cuarto({ noche: true });
export function dibuja(g, t) {
  const l = CUARTO.slice();
  const mece = 0.15 * Math.sin(t * 3);
  m.madre(l, { pos: [0, 0, -1], cara: "llora", parpadeo: m.parpadeo(t, 3), pose: k.poseSostiene(1.0) });
  k.muneco(l, { pos: [0, 2.6, 0.4], M: k.rotZ(mece), rumbo: Math.PI / 2 + mece, esc: 0.35, ropa: k.ROPAS.bebe, cara: "dormido", tumbado: 1 });
  k.cajaDestino(l, { pos: [3.2, 0, 1.5], lado: 1.6, material: "negra", abierta: 0.4, rumbo: -0.4 });
  const sale = k.tramo(t, Td - 0.3, Tfin);
  m.monstruo(l, { pie: [3.2, 1 + 2 * sale, 1.5], esc: 0.04 + 0.04 * sale, t });
  const c = k.mira([1, 5.2, 9.5 - 1.5 * k.tramo(t, T0, Tfin)], [1, 3.6, 0]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.interior, suelo: { y: 0, color: "#a07a52", rejilla: 3 } });
  g.save(); g.globalCompositeOperation = "color"; g.fillStyle = "rgb(160,115,60)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  m.ojosMonstruo([3.2, 1 + 2 * sale, 1.5], 0.04 + 0.04 * sale).forEach((o) => m.brilloEn(g, c, o, 0.5, "255,40,20", sale));
  m.acabado(g, t, { bloom: 0.35, vineta: 0.9, grano: 0.12 });
}
