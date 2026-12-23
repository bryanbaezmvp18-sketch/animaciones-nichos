// «¡Detente! No tienes idea de lo que estás haciendo.» Primer plano del alcalde gritando, con la mano en alto, dentro
// de la cabina: detrás, la puerta abierta con su luz, los dos guardias y las paredes de monitores.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(4).inicio;
export const entrada = "zoom";
const F = m.f(4), T0 = F.inicio, Tfin = m.f(5).inicio;
export const grito = T0;
export function dibuja(g, t) {
  const l = m.cabina(t, { puerta: 1 });
  const golpe = k.pulso(t, T0 + 0.08, 0.12);
  m.alcalde(l, { pos: [0, 0, 8], rumbo: Math.PI, cara: t < T0 + 0.7 ? "grita" : "enojado", parpadeo: m.parpadeo(t, 5), pose: { ...k.POSE_QUIETA, bd: [1.6, -0.25], cab: [0, -0.08] } });
  for (const s of [-1, 1]) m.guardia(l, { pos: [s * 3.6, 0, 11.5], rumbo: Math.PI, cara: "enojado", parpadeo: m.parpadeo(t, 6 + s) });
  const z = 8 - 6.6 + 0.5 * golpe + 0.6 * k.tramo(t, T0, Tfin);
  const c = k.mira([0.9 - 0.4 * k.tramo(t, T0, Tfin), 4.95, z], [0, 4.6, 8]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [60, 200], luces: [...m.LUCES_CABINA, { pos: [0, 6, 13], color: [255, 210, 150], radio: 12, fuerza: 0.6 }, { pos: [1.5, 6.5, 3], color: [255, 225, 190], radio: 8, fuerza: 1.1 }] });
  const p = k.punto3d(c, [0, 6, 15.9]); if (p) k.brillo(g, p.x, p.y, 900, "255,220,170", 0.2);
  if (golpe > 0.02) { g.fillStyle = `rgba(255,255,255,${0.25 * golpe})`; g.fillRect(0, 0, 1080, 1920); }
  m.acabado(g, t, { bloom: 0.4, vineta: 0.7 });
}
