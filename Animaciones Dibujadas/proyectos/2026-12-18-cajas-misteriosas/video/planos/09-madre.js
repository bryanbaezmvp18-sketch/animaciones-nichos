// «Mi madre siempre me advirtió que jamás debía abrirla, ni siquiera al cumplir los dieciocho años.» La madre entra
// preocupada y le advierte con el dedo; él agacha la cabeza con la caja negra en las manos. La cámara se acerca a ella
// en «jamás».
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(7).inicio;
export const entrada = "barrido";
const F7 = m.f(7), T0 = F7.inicio, Tj = F7.t("jamas"), Tfin = m.f(8).inicio;
const L = m.cuarto();
const P = [-1, 0, 2], M = [5.5, 0, 0.5];
const cam = k.ruta([[T0, { pos: [-6.5, 6.5, 9.5], mira: [3, 4.4, 0] }], [Tj + 0.15, { pos: [-0.5, 6.4, 6.2], mira: [5.2, 5.4, 0.4] }], [Tfin, { pos: [0.2, 6.2, 5.6], mira: [5.4, 5.6, 0.4] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  const entra = k.entra(k.tramo(t, T0, T0 + 0.8));
  const mx = M[0] + 5 * (1 - entra);
  const dedo = t > Tj - 0.2 ? 0.25 * Math.sin((t - Tj) * 14) : 0;
  m.madre(l, { pos: [mx, 0, M[2]], rumbo: -Math.PI / 2 + 0.55, cara: "preocupada", parpadeo: m.parpadeo(t, 9), pose: entra < 1 ? k.poseAnda(t * 9, 1 - entra) : { ...k.POSE_QUIETA, bd: [1.5 + dedo, -0.35], cab: [0, 0.05] } });
  m.prota(l, { pos: P, rumbo: Math.PI / 2 - 0.3, cara: "triste", parpadeo: m.parpadeo(t, 7), pose: { ...k.poseSostiene(0.9), cab: [0, 0.25] } });
  m.cajaEnManos(l, { pos: P, rumbo: Math.PI / 2 - 0.3, material: "negra", lado: 1.5 });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.interior, suelo: { y: 0, color: "#b98a5a", rejilla: 2 }, niebla: [60, 200] });
  m.acabado(g, t, { color: "rgba(80,70,120,0.18)" });
}
