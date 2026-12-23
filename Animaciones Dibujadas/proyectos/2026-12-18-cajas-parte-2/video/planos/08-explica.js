// «Me explicó que las cajas no controlaban nuestros destinos, sino que nos protegían...» El alcalde señala una pantalla
// enorme; él la mira. La cámara gira hacia la pantalla.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(5).inicio;
export const entrada = "barrido";
const F = m.f(5), T0 = F.inicio, Tp = F.t("protegian");
export function dibuja(g, t) {
  const l = [];
  l.push(...m.cabina(t));
  k.caja(l, { pos: [0, 11.5, -17.5], tam: [19, 9.5, 0.4], color: "#05070c", emite: 1, sombra: false, deco: { frente: m.sombrasTrasMuralla(t, 0) } });
  const se = k.suave(k.tramo(t, T0, T0 + 0.6));
  m.alcalde(l, { pos: [-6, 0, 0], rumbo: 0.5, cara: "preocupada", parpadeo: m.parpadeo(t, 5), pose: { ...k.POSE_QUIETA, bi: [1.5 * se, 0.6 * se], cab: [-0.5 * se, 0] } });
  m.prota(l, { pos: [4, 0, 1], rumbo: -0.6 - 2.2 * k.suave(k.tramo(t, T0 + 1.2, Tp)), cara: "preocupada", parpadeo: m.parpadeo(t, 8) });
  const c = k.ruta([[T0, { pos: [2, 6.5, 15], mira: [-1, 4.5, 0] }], [Tp, { pos: [0, 8, 6], mira: [0, 10.5, -17] }]])(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [80, 300], luces: [...m.LUCES_CABINA, { pos: [0, 10, -10], color: [255, 60, 60], radio: 20, fuerza: 0.4 }] });
  m.brilloEn(g, c, [0, 11.5, -17], 30, "255,60,60", 0.2);
  m.acabado(g, t, { bloom: 0.4, vineta: 0.75 });
}
