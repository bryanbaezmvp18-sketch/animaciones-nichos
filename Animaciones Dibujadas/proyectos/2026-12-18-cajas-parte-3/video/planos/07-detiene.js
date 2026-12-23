// «Corrí hacia ella, pero el alcalde me detuvo.» Él corre hacia su madre (al fondo, bajo los escombros); en «alcalde»
// el alcalde entra por un lado y lo agarra del brazo; él frena en «detuvo».
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(6).inicio;
export const entrada = "barrido";
const T0 = m.f(6).inicio, Ta = m.f(6).t("alcalde"), Td = m.f(6).t("detuvo"), Tfin = m.f(7).inicio;
const ROCAS = []; m.escombros(ROCAS, { centro: [0, 0, -31.8], n: 9, radio: 1.8, semilla: 21, tam: 1.3 }); m.escombros(ROCAS, { centro: [-8, 0, -20], n: 10, radio: 3, semilla: 24, tam: 2 });
export const agarra = Td - 0.05;
export function dibuja(g, t) {
  const l = m.CIUDAD_NOCHE.cajas.concat(m.CALLE_ROTA, ROCAS);
  m.madre(l, { pos: [0, 0.3, -30], rumbo: Math.PI, tumbado: 1, cara: "llora", pose: { ...k.POSE_QUIETA, bd: [2.7, -0.2] } });
  const frena = k.suave(k.tramo(t, Ta, Td + 0.1));
  const z = -4 * (t - T0) * (1 - frena * 0.8) - (Ta - T0) * 4 * frena * 0.0;
  const zp = -2 - Math.min(t - T0, Td - T0 + 0.1) * 4.2;
  m.prota(l, { pos: [0, 0, zp], rumbo: Math.PI + 0.4 * frena, cara: frena > 0.5 ? "grita" : "decidido", parpadeo: m.parpadeo(t, 8), pose: frena < 0.6 ? k.poseCorre((t - T0) * 11) : { ...k.POSE_QUIETA, bd: [1.6, 0.2], tronco: 0.25, bi: [-0.5, 0.2] } });
  const entra = k.suave(k.tramo(t, Ta - 0.35, Td));
  m.alcalde(l, { pos: [3.5 - 2.3 * entra, 0, zp + 1.4], rumbo: -Math.PI / 2 + 0.6, cara: "enojado", parpadeo: m.parpadeo(t, 5), pose: entra < 1 ? k.poseAnda((t - T0) * 9) : { ...k.POSE_QUIETA, bd: [1.4, 0.6] } });
  const c = k.mira([8, 5.5, zp + 9], [0, 3.5, zp - 4]);
  k.pinta3d(g, c, l, { cielo: m.CIELO_ROJO, suelo: { y: 0, color: "#3a3430", rejilla: 4 }, niebla: [40, 400], luces: [{ pos: [3, 6, zp + 3], color: [255, 140, 80], radio: 10, fuerza: 0.7 }], t });
  m.fuegos(g, c, t, m.FUEGOS);
  k.atmosfera(g, t, 0, 0, { n: 50, color: "255,150,80", al: 0.6, sube: 50, semilla: 9 });
  m.acabado(g, t, { bloom: 0.4, vineta: 0.75 });
}
