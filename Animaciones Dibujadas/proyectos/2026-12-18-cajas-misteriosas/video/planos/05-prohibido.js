// «...estaba prohibido abrirlas antes de cumplir los dieciocho años.» Un niño estira las manos hacia su caja; la tapa
// se levanta un poco y salta un candado rojo: retira las manos asustado. Detrás sube un 18 enorme de cubos rojos.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(3).t("estaba");
export const entrada = "zoom";
const F3 = m.f(3), T0 = F3.t("estaba"), Tp = F3.t("prohibido"), Ta = F3.t("abrirlas"), T18 = F3.t("dieciocho"), Tfin = m.f(4).inicio;
const cam = k.ruta([[T0, { pos: [2.5, 5.2, -8.5], mira: [0, 2.6, 2] }], [T18, { pos: [-2, 5, -10], mira: [0, 4, 4] }], [Tfin, { pos: [-3, 6.5, -14], mira: [0, 6, 6] }]]);
export function dibuja(g, t) {
  const l = [];
  const alcanza = k.suave(k.tramo(t, T0, Tp)), retira = k.entra(k.tramo(t, Ta, Ta + 0.3));
  const brazos = 0.6 + 0.7 * alcanza - 0.9 * retira;
  k.muneco(l, { pos: [0, 0, 3.4], rumbo: Math.PI, esc: 0.75, ropa: k.ROPAS.comun, cara: retira > 0.3 ? "susto" : "normal", parpadeo: m.parpadeo(t, 2), pose: { ...k.POSE_QUIETA, bi: [brazos, 0], bd: [brazos, 0], tronco: 0.15 * alcanza - 0.15 * retira } });
  const tapa = 0.25 * k.pulso(t, Tp + 0.05, 0.18);
  k.cajaDestino(l, { pos: [0, 0, 0], lado: 2.4, material: "plata", abierta: tapa, rumbo: Math.PI });
  const sale = k.entra(k.tramo(t, Tp, Tp + 0.25));
  k.caja(l, { pos: [0, 1.0 + 0.3 * sale, -1.35], tam: [0.9 * sale + 0.01, 0.8 * sale + 0.01, 0.3], color: "#e02a2a", emite: 0.5 });
  const u18 = k.entra(k.tramo(t, T18 - 0.2, T18 + 0.5));
  if (u18 > 0) m.numero3d(l, "18", { pos: [0, -14 + 16 * u18, 16], rumbo: Math.PI, cubo: 1.8, color: "#ff3030", emite: 0.7 });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.tarde, suelo: { y: 0, color: "#b7a88e", rejilla: 3 }, niebla: [60, 300] });
  m.brilloEn(g, c, [0, 1.2, -1.5], 4, "255,70,60", sale * (0.4 + 0.6 * k.pulso(t, Tp + 0.15, 0.3)));
  if (u18 > 0) m.brilloEn(g, c, [0, 6, 16], 26, "255,60,50", 0.5 * u18);
  m.acabado(g, t, { color: "rgba(255,150,80,0.18)" });
}
