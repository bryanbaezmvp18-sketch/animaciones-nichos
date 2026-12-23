// «Entonces, una de las criaturas se acercó y me dijo:» Desde detrás de él (de espaldas, frente a la niebla): una
// criatura sale de la oscuridad y camina hacia él; él se gira, asustado.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(15).inicio;
export const entrada = "barrido";
const T0 = m.f(15).inicio, Ta = m.f(15).t("acerco"), Tfin = m.f(16).inicio;
export const pisadas = [Ta - 0.6, Ta, Ta + 0.6];
const PIEDRAS = []; m.escombros(PIEDRAS, { centro: [-14, 0, 40], n: 12, radio: 8, semilla: 43, tam: 2.5 }); m.escombros(PIEDRAS, { centro: [16, 0, 30], n: 10, radio: 7, semilla: 44, tam: 2.5 });
export function dibuja(g, t) {
  const l = PIEDRAS.slice();
  const av = k.suave(k.tramo(t, T0, Tfin));
  const pie = [0, 0, 70 - 42 * av];
  m.monstruo(l, { pie, esc: 1.1, t, anda: av < 1 ? (t - T0) * 3.2 : null, rumbo: Math.PI });
  const gira = k.suave(k.tramo(t, Ta - 0.3, Ta + 0.2));
  m.prota(l, { pos: [0, 0, 18], rumbo: Math.PI * gira * 0.0 + Math.PI * 0 + (gira * 0), cara: gira > 0.5 ? "miedo" : "triste", pose: { ...k.POSE_QUIETA, bi: [0.5 * gira, 0.4], bd: [0.5 * gira, 0.4] } });
  const c = k.mira([3, 4.5, 8], [0, 14, 60]);
  k.pinta3d(g, c, l, { cielo: { ...k.CIELOS.noche, horizonte: "#2a1424" }, suelo: { y: 0, color: "#2e2a26" }, niebla: [30, 160], t });
  m.ojosMonstruo(pie, 1.1, Math.PI, av < 1 ? (t - T0) * 3.2 : null).forEach((o) => m.brilloEn(g, c, o, 5, "255,40,20", 1));
  k.atmosfera(g, t, 0, 0, { n: 70, color: "170,170,200", al: 0.6, sube: 10, semilla: 14 });
  m.acabado(g, t, { bloom: 0.45, vineta: 0.85 });
}
