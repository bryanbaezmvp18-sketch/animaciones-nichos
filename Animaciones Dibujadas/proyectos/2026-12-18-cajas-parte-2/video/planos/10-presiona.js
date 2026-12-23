// «No le creí y presioné el botón.» Su cara decidida; en «presioné» golpea el botón con la mano: un fogonazo rojo y
// todas las pantallas parpadean.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(6).inicio;
export const entrada = "barrido";
const F = m.f(6), T0 = F.inicio, Tp = F.t("presione");
export const clic = Tp + 0.12;
export function dibuja(g, t) {
  const l = m.cabina(t);
  const golpe = k.entra(k.tramo(t, Tp - 0.05, Tp + 0.12));
  m.boton(l, { pos: [0, 0.4, 0], presion: golpe, brillo: 1 + 2 * k.pulso(t, Tp + 0.15, 0.25) });
  m.prota(l, { pos: [0, 0, 3.6], rumbo: Math.PI, cara: "decidido", parpadeo: m.parpadeo(t, 8), pose: { ...k.POSE_QUIETA, bd: [2.4 - 1.0 * golpe, 0], tronco: 0.1 + 0.25 * golpe } });
  for (let i = -3; i <= 3; i++) { const on = Math.sin(t * 40 + i * 3) > -0.2 || t < Tp; k.caja(l, { pos: [i * 6.4, 17.5, -17.6], tam: [5.8, 2.4, 0.3], color: on ? "#1a6fd6" : "#05070c", emite: 1, sombra: false }); }
  const c = k.ruta([[T0, { pos: [1.5, 7.2, -4.6], mira: [0, 4.6, 3.0] }], [Tp - 0.15, { pos: [2.2, 7.8, -6.0], mira: [0, 4.0, 2.0] }], [Tp + 0.4, { pos: [4, 9, -9], mira: [0, 4, 1] }]])(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [80, 300], luces: [...m.LUCES_CABINA, { pos: [0, 7, 0], color: [255, 40, 30], radio: 14, fuerza: 1 + 2 * k.pulso(t, Tp + 0.15, 0.3) }] });
  const p = k.punto3d(c, [0, 3.8, 0]); if (p) k.fogonazo(g, p.x, p.y, t - Tp - 0.1, 1200, "255,80,60");
  m.acabado(g, t, { bloom: 0.5, vineta: 0.75 });
}
