// «Allí encontré una enorme puerta escondida detrás de una muralla.» En las afueras, de noche: una muralla gigantesca
// que sube hasta perderse; la cámara baja por ella hasta el protagonista, diminuto, delante de una puerta de metal.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(16).inicio;
export const entrada = "barrido-abajo";
const F = m.f(16), T0 = F.inicio, Tp = F.t("puerta"), Tfin = m.f(17).inicio;
const L = m.muralla();
const cam = k.ruta([[T0, { pos: [30, 150, 70], mira: [0, 160, 0] }], [Tp, { pos: [18, 30, 55], mira: [0, 18, 0] }], [Tfin, { pos: [10, 12, 34], mira: [0, 11, 0] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  const anda = k.tramo(t, T0, Tp + 0.5);
  m.prota(l, { pos: [2, 0, 22 - 12 * anda], rumbo: Math.PI, pose: anda < 1 ? k.poseAnda((t - T0) * 9) : k.POSE_QUIETA });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.noche, suelo: { y: 0, color: "#4a4436" }, niebla: [150, 900], t });
  const p = k.punto3d(c, [0, 13, 4.5]);
  if (p) k.brillo(g, p.x, p.y, (k.F * 40) / p.z, "120,200,255", 0.25 + 0.1 * Math.sin(t * 3));
  m.acabado(g, t, { vineta: 0.7, color: "rgba(40,60,140,0.2)" });
}
