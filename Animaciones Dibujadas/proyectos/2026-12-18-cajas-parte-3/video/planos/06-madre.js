// «…vi a mi madre atrapada bajo los escombros.» Su madre tumbada en la calle con bloques encima de las piernas, estira
// el brazo pidiendo ayuda; polvo y fuego alrededor. La cámara baja hacia ella.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(5).t("vi");
export const entrada = "zoom";
const T0 = m.f(5).t("vi"), Te = m.f(5).t("escombros"), Tfin = m.f(6).inicio;
const ROCAS = []; m.escombros(ROCAS, { centro: [0, 0, 0.6], n: 7, radio: 1.1, semilla: 21, tam: 1.1 }); m.escombros(ROCAS, { centro: [-6, 0, -6], n: 10, radio: 3, semilla: 22, tam: 2 }); m.escombros(ROCAS, { centro: [7, 0, -4], n: 10, radio: 3, semilla: 23, tam: 2 });
k.caja(ROCAS, { pos: [0.4, 1.3, 1.4], M: k.rotZ(0.25), tam: [3.2, 0.9, 1.2], color: "#7a5a3a" });  // una viga sobre las piernas
export function dibuja(g, t) {
  const l = m.CIUDAD_NOCHE.cajas.concat(m.CALLE_ROTA, ROCAS);
  const pide = 0.5 + 0.5 * Math.sin(t * 5);
  m.madre(l, { pos: [0, 0.3, 0], rumbo: Math.PI, tumbado: 1, cara: "llora", parpadeo: m.parpadeo(t, 3), pose: { ...k.POSE_QUIETA, bd: [2.6 + 0.25 * pide, -0.2], bi: [0.4, 0.3], cab: [-0.3, 0] } });
  const c = k.ruta([[T0, { pos: [7, 6, 4.5], mira: [0, 0.8, 2.5] }], [Tfin, { pos: [5, 4, 3.8], mira: [0, 0.9, 2.8] }]])(t);
  k.pinta3d(g, c, l, { cielo: m.CIELO_ROJO, suelo: { y: 0, color: "#3a3430", rejilla: 4 }, niebla: [30, 400], luces: [{ pos: [3, 5, 4], color: [255, 140, 80], radio: 10, fuerza: 0.8 }], t });
  m.fuegos(g, c, t, m.FUEGOS);
  m.brilloEn(g, c, [-6, 3, -6], 8, "255,120,40", 0.6 + 0.3 * Math.sin(t * 11));
  k.atmosfera(g, t, 0, 0, { n: 60, color: "220,190,160", al: 0.6, sube: 25, semilla: 8 });
  m.acabado(g, t, { bloom: 0.4, vineta: 0.8 });
}
