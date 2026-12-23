// «…por qué mi madre nunca quiso que abriera mi caja.» Recuerdo en sepia: su cuarto, la madre le advierte con el dedo
// junto a la caja negra de la mesita.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(11).t("madre");
export const entrada = "destello";
const T0 = m.f(11).t("madre"), Tfin = m.f(12).inicio;
const CUARTO = m.cuarto({ noche: false });
export function dibuja(g, t) {
  const l = CUARTO.slice();
  k.cajaDestino(l, { pos: [m.MESITA[0], 3.2, m.MESITA[2]], lado: 2, material: "negra", rumbo: 0.3 });
  const dedo = Math.sin(t * 9) * 0.15;
  m.madre(l, { pos: [2, 0, -2.5], rumbo: -0.7, cara: "preocupada", parpadeo: m.parpadeo(t, 3), pose: { ...k.POSE_QUIETA, bd: [2.0 + dedo, -0.4] } });
  m.prota(l, { pos: [-3.4, 0, -0.5], rumbo: 2.0, esc: 0.8, cara: "triste" });
  const c = k.mira([-1 + 0.5 * k.tramo(t, T0, Tfin), 5.4, 8.5], [0.5, 4, -2]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.interior, suelo: { y: 0, color: "#a07a52", rejilla: 3 } });
  g.save(); g.globalCompositeOperation = "color"; g.fillStyle = "rgb(160,115,60)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  m.acabado(g, t, { bloom: 0.3, vineta: 0.9, grano: 0.12 });
}
