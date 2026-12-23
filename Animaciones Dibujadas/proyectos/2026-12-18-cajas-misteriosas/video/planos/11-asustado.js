// «Asustado, decidí abrirla.» Primer plano del protagonista asustado, de noche, iluminado por la luna; se sienta y
// estira las manos hacia la caja negra, que queda delante, en primer plano.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(9).inicio;
export const entrada = "zoom";
const F9 = m.f(9), T0 = F9.inicio, Td = F9.t("decidi"), Tfin = m.f(10).inicio;
const L = m.cuarto({ noche: true });
const P = [3.2, 0, -2.6];
const cam = k.ruta([[T0, { pos: [4.6, 6.6, -8.6], mira: [3.2, 4.8, -2.6] }], [Tfin, { pos: [4.2, 6.4, -8.0], mira: [3.2, 4.3, -2.6] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  const estira = k.suave(k.tramo(t, Td - 0.1, Tfin));
  m.prota(l, { pos: P, rumbo: Math.PI, cara: t < Td ? "susto" : "decidido", parpadeo: m.parpadeo(t, 3), mira: [0, 0.5], pose: { ...k.POSE_QUIETA, bi: [0.3 + 0.9 * estira, 0], bd: [0.3 + 0.9 * estira, 0], tronco: 0.2 * estira, cab: [0, 0.15 * estira] } });
  k.caja(l, { pos: [3.2, 1.6, -6.0], tam: [3.6, 3.2, 3], color: "#8a5e3c" });
  k.cajaDestino(l, { pos: [3.2, 3.2, -5.8], lado: 1.6, material: "negra", rumbo: Math.PI + 0.2 });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.noche, suelo: { y: 0, color: "#6a5a4a" }, niebla: [60, 200], luces: [{ pos: [3, 9, 2], color: [130, 160, 255], radio: 12, fuerza: 0.8 }] });
  m.acabado(g, t, { vineta: 0.8, color: "rgba(40,60,140,0.25)" });
}
