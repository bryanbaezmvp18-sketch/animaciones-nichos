// «Activé la protección…» Él gira la llave con fuerza: una onda de luz azul sale del botón y recorre la sala; todas
// las pantallas pasan de rojo a azul.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(13).inicio;
export const entrada = "barrido";
const T0 = m.f(13).inicio, Tfin = m.f(13).t("exterior");
export const onda = T0 + 0.15;
export function dibuja(g, t) {
  const l = m.cabina(t);
  const azul = k.tramo(t, onda, onda + 0.3);
  m.boton(l, { pos: [0, 0, 0], brillo: 1 + 2 * k.pulso(t, onda, 0.3) });
  m.prota(l, { pos: [0, 0, -3.6], cara: "decidido", parpadeo: 0, pose: { ...k.POSE_QUIETA, bd: [1.3, 0], tronco: 0.2 } });
  const c = k.mira([4.5, 6.5, -11], [0, 3.5, -1]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [80, 300], luces: [...m.LUCES_CABINA, { pos: [0, 5, 0], color: [90, 190, 255], radio: 30, fuerza: 2 * azul }] });
  const p = k.punto3d(c, [0, 3.8, 0]); if (p) { k.fogonazo(g, p.x, p.y, t - onda, 1600, "120,210,255"); g.strokeStyle = `rgba(150,220,255,${Math.max(0, 1 - (t - onda) * 1.5)})`; g.lineWidth = 18; g.beginPath(); g.arc(p.x, p.y, Math.max(0, (t - onda) * 1800), 0, 7); g.stroke(); }
  if (azul > 0) { g.fillStyle = `rgba(40,140,255,${0.12 * azul})`; g.fillRect(0, 0, 1080, 1920); }
  m.acabado(g, t, { bloom: 0.5, vineta: 0.7 });
}
