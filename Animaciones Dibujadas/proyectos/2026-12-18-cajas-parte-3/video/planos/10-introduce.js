// «Introduje la llave y apareció un mensaje:» De cerca: la cerradura dorada del pedestal del botón; la llave entra en
// «llave», gira, y todas las pantallas se vuelven rojas en «apareció».
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(9).inicio;
export const entrada = "zoom";
const T0 = m.f(9).inicio, Tl = m.f(9).t("llave"), Ta = m.f(9).t("aparecio"), Tfin = m.f(10).inicio;
export const clic = Tl + 0.2, aparece = Ta;
const cerradura = (g) => { g.fillStyle = "#f2c94c"; g.fillRect(0, 0, 100, 100); g.fillStyle = "#1b1b1f"; g.beginPath(); g.arc(50, 38, 14, 0, 7); g.fill(); g.fillRect(43, 40, 14, 36); };
export function dibuja(g, t) {
  const l = m.cabina(t);
  m.boton(l, { pos: [0, 0, 0], brillo: 0.6 });
  k.caja(l, { pos: [0, 1.3, -2.56], tam: [1.4, 1.4, 0.12], color: "#f2c94c", emite: 0.3, deco: { atras: cerradura } });
  const entra = k.suave(k.tramo(t, Tl - 0.25, Tl + 0.15)), gira = k.suave(k.tramo(t, Tl + 0.15, Tl + 0.45));
  m.llave(l, { pos: [0.1, 1.2, -4.0 + 0.95 * entra], M: k.mulM(k.rotY(Math.PI / 2), k.rotX(gira * Math.PI / 2)), tam: 1.2 });
  m.prota(l, { pos: [2.4, 0, -4.6], rumbo: -0.6, cara: "decidido", parpadeo: m.parpadeo(t, 8), pose: { ...k.POSE_QUIETA, bd: [1.2, 0], tronco: 0.2 } });
  const rojo = k.tramo(t, Ta, Ta + 0.2);
  const c = k.ruta([[T0, { pos: [-2.6, 2.6, -6.8], mira: [0, 1.4, -2.6] }], [Ta, { pos: [-2.2, 2.4, -5.8], mira: [0, 1.4, -2.6] }], [Tfin, { pos: [-3.5, 4.5, -9], mira: [0, 2.5, -2] }]])(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [80, 300], luces: [...m.LUCES_CABINA, { pos: [0, 3, -4], color: [255, 210, 90], radio: 5, fuerza: 0.8 }, { pos: [0, 12, -12], color: [255, 30, 30], radio: 40, fuerza: 1.4 * rojo }] });
  if (rojo > 0) { g.fillStyle = `rgba(255,0,0,${0.15 * rojo * (0.7 + 0.3 * Math.sin(t * 10))})`; g.fillRect(0, 0, 1080, 1920); }
  m.acabado(g, t, { bloom: 0.45, vineta: 0.75 });
}
