// «Pero justo cuando iba a presionarlo,» De cerca: su mano baja despacio hacia el botón rojo que late.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(3).inicio;
export const entrada = "zoom";
const F = m.f(3), T0 = F.inicio, Ta = F.t("aparecio");
export const latidos = [T0 + 0.3, T0 + 0.95, T0 + 1.55];
export function dibuja(g, t) {
  const l = m.cabina(t);
  const late = Math.max(...latidos.map((x) => k.pulso(t, x, 0.12)));
  m.boton(l, { pos: [0, 0.4, 0], brillo: 0.7 + 0.6 * late });
  const baja = k.suave(k.tramo(t, T0, Ta + 0.1));
  m.prota(l, { pos: [0, 0, 3.6], rumbo: Math.PI, cara: "decidido", pose: { ...k.POSE_QUIETA, bd: [1.45 - 0.2 * baja, 0], tronco: 0.25 + 0.1 * baja } });
  const c = k.mira([3.2, 7.4, -4.6], [0.3, 4.2, 1.8]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [80, 300], luces: [...m.LUCES_CABINA, { pos: [0, 7, 0], color: [255, 40, 30], radio: 10, fuerza: 0.9 + 0.8 * late }] });
  m.brilloEn(g, c, [0, 4.0, 0], 7, "255,50,40", 0.5 + 0.5 * late);
  m.acabado(g, t, { bloom: 0.5, vineta: 0.8 });
}
