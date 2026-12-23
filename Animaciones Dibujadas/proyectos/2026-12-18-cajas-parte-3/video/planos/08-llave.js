// «¡La llave dorada! ¡Todavía puedes salvarnos!» El alcalde, de cerca, levanta la llave dorada; brilla y suelta
// chispas en «dorada». Detrás, la ciudad en llamas.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(7).inicio;
export const entrada = "zoom";
const T0 = m.f(7).inicio, Td = m.f(7).t("dorada"), Tfin = m.f(8).inicio;
export const brillo = Td;
export function dibuja(g, t) {
  const l = m.CIUDAD_NOCHE.cajas.concat(m.CALLE_ROTA);
  const sube = k.entra(k.tramo(t, T0, Td));
  m.alcalde(l, { pos: [0, 0, 0], cara: t < m.f(7).t("todavia") ? "grita" : "preocupada", parpadeo: m.parpadeo(t, 5), pose: { ...k.POSE_QUIETA, bd: [0.4 + 2.2 * sube, -0.3 * sube] } });
  const P = [1.1, 3.2 + 3.3 * sube, 0.9 + 0.6 * sube];
  m.llave(l, { pos: P, M: k.mulM(k.rotY(0.5 * Math.sin(t * 1.4)), k.rotZ(0.3)), tam: 1.1 });
  const c = k.mira([1.8, 5.6, 7.4 - 0.7 * k.tramo(t, T0, Tfin)], [0.4, 5.4, 0]);
  k.pinta3d(g, c, l, { cielo: m.CIELO_ROJO, suelo: { y: 0, color: "#3a3430", rejilla: 4 }, niebla: [20, 400], luces: [{ pos: [P[0], P[1] + 1, P[2] + 1], color: [255, 210, 90], radio: 6, fuerza: 1.2 * sube }, { pos: [0, 6, 5], color: [255, 160, 120], radio: 8, fuerza: 0.5 }], t });
  m.fuegos(g, c, t, m.FUEGOS);
  const p = k.punto3d(c, [P[0], P[1] + 0.6, P[2]]);
  if (p) { k.brillo(g, p.x, p.y, 380, "255,210,90", 0.6 * sube + 0.4 * k.pulso(t, Td, 0.4)); k.fogonazo(g, p.x, p.y, t - Td, 600, "255,220,120"); }
  k.atmosfera(g, t, 0, 0, { n: 40, color: "255,210,110", al: sube, sube: 80, semilla: 10 });
  m.acabado(g, t, { bloom: 0.45, vineta: 0.75 });
}
