// «…encontré un botón que podía liberar a todos los habitantes.» Un botón rojo enorme sobre un pedestal con rayas de
// peligro, que late; la cámara se acerca mientras él estira la mano.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(2).t("boton");
export const entrada = "barrido";
const F = m.f(2), T0 = F.t("boton"), Tfin = m.f(3).inicio;
export const latidos = [T0 + 0.3, T0 + 1.1, T0 + 1.9];
export function dibuja(g, t) {
  const l = [];
  l.push(...m.cabina(t));
  const late = Math.max(...latidos.map((x) => k.pulso(t, x, 0.12)));
  m.boton(l, { pos: [0, 0.4, 0], brillo: 0.7 + 0.6 * late });
  const estira = k.suave(k.tramo(t, T0 + 0.6, Tfin));
  m.prota(l, { pos: [0, 0, 5.2], rumbo: Math.PI, cara: "decidido", pose: { ...k.POSE_QUIETA, bd: [0.3 + 1.1 * estira, 0], tronco: 0.1 * estira } });
  const c = k.ruta([[T0, { pos: [8, 8, -11], mira: [0, 3.6, 2] }], [Tfin, { pos: [4.5, 7, -7.5], mira: [0, 4, 2.5] }]])(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [80, 300], luces: [...m.LUCES_CABINA, { pos: [0, 7, 0], color: [255, 40, 30], radio: 14, fuerza: 0.8 + 0.8 * late }] });
  m.brilloEn(g, c, [0, 3.9, 0], 9, "255,50,40", 0.5 + 0.5 * late);
  m.acabado(g, t, { bloom: 0.5, vineta: 0.75 });
}
