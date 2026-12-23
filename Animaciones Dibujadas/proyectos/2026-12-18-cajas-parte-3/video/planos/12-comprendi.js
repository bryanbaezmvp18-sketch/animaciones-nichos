// «Entonces comprendí…» Su cara bañada de rojo por la pantalla; en «comprendí» abre los ojos: se da cuenta.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(11).inicio;
export const entrada = "zoom";
const T0 = m.f(11).inicio, Tc = m.f(11).t("comprendi"), Tfin = m.f(11).t("madre");
export const latido = Tc;
export function dibuja(g, t) {
  const l = m.cabina(t);
  m.prota(l, { pos: [0, 0, 0], cara: t < Tc ? "triste" : "sorpresa", parpadeo: m.parpadeo(t, 8), pose: { ...k.POSE_QUIETA, cab: [0, 0.05] } });
  const c = k.mira([0.4, 4.9, 6.2 - 1.2 * k.suave(k.tramo(t, T0, Tfin))], [0, 4.6, 0]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [20, 100], luces: [{ pos: [0, 8, 6], color: [255, 50, 50], radio: 10, fuerza: 1.0 }] });
  m.acabado(g, t, { bloom: 0.4, vineta: 0.85 });
  const z = k.pulso(t, Tc, 0.15); if (z > 0.01) { g.fillStyle = `rgba(255,255,255,${0.2 * z})`; g.fillRect(0, 0, 1080, 1920); }
}
