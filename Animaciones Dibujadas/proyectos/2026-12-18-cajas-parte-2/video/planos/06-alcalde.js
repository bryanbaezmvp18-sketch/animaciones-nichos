// «…apareció el alcalde.» Detrás de él se abren unas puertas de metal y entra el alcalde a pasos fuertes, con dos
// guardias; él se da la vuelta.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(3).t("aparecio");
export const entrada = "barrido";
const T0 = m.f(3).t("aparecio"), Tfin = m.f(4).inicio;
export const puerta = T0 - 0.05;
export const pasos = [T0 + 0.25, T0 + 0.55, T0 + 0.85];
export function dibuja(g, t) {
  const l = [];
  const ab = k.suave(k.tramo(t, T0 - 0.1, T0 + 0.4));
  l.push(...m.cabina(t, { puerta: ab }));
  const anda = k.tramo(t, T0 + 0.1, Tfin);
  m.alcalde(l, { pos: [0, 0, 14 - 6 * anda], rumbo: Math.PI, cara: "enojado", parpadeo: m.parpadeo(t, 5), pose: anda < 1 ? k.poseAnda((t - T0) * 9) : k.POSE_QUIETA });
  for (const s of [-1, 1]) m.guardia(l, { pos: [s * 3.4, 0, 15 - 5 * anda], rumbo: Math.PI, cara: "enojado", pose: k.poseAnda((t - T0) * 9 + 1) });
  const gira = k.suave(k.tramo(t, T0 + 0.2, T0 + 0.6));
  m.prota(l, { pos: [2.5, 0, 3.2], rumbo: Math.PI * (1 - gira), cara: "susto", pose: k.POSE_QUIETA });
  m.boton(l, { pos: [0, 0, 0] });
  const c = k.mira([7, 7, -9], [0.5, 4.8, 8]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [80, 300], luces: [...m.LUCES_CABINA, { pos: [0, 6, 13], color: [255, 210, 150], radio: 18, fuerza: 1.2 * ab }] });
  const p = k.punto3d(c, [0, 6, 15.9]); if (p) k.brillo(g, p.x, p.y, 1500 * ab, "255,220,170", 0.5 * ab);
  m.acabado(g, t, { bloom: 0.5, vineta: 0.7 });
}
