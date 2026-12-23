// «Y yo acababa de destruirla.» Hoy: él, solo, de pie sobre los bloques caídos de la muralla, mirándose las manos;
// detrás, la ciudad bajo el cielo rojo y el humo. La cámara se le acerca despacio.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(2).inicio;
export const entrada = "destello";
const T0 = m.f(2).inicio, Td = m.f(2).t("destruirla"), Tfin = m.f(3).inicio;
const SUELO = []; m.escombros(SUELO, { centro: [0, 0, 0], n: 26, radio: 9, semilla: 7, tam: 2.4 }); m.escombros(SUELO, { centro: [-14, 0, -12], n: 12, radio: 6, semilla: 8, tam: 3 }); m.escombros(SUELO, { centro: [16, 0, -8], n: 12, radio: 6, semilla: 9, tam: 3 });
const C = m.CIUDAD_NOCHE;
export function dibuja(g, t) {
  const l = C.cajas.concat(SUELO);
  const baja = k.suave(k.tramo(t, T0 + 0.2, Td));
  m.prota(l, { pos: [0, 2.2, 6], cara: t < Td ? "triste" : "llora", parpadeo: m.parpadeo(t, 8), pose: { ...k.POSE_QUIETA, bi: [0.9 * baja, 0.35], bd: [0.9 * baja, -0.35], cab: [0, 0.35 * baja] } });
  const c = k.mira([1.5, 7.6, 18 - 4 * k.tramo(t, T0, Tfin)], [0, 6, 4]);
  k.pinta3d(g, c, l, { cielo: m.CIELO_ROJO, suelo: { y: 0, color: "#3a3430" }, niebla: [60, 600], luces: [{ pos: [4, 9, 12], color: [255, 140, 90], radio: 12, fuerza: 0.6 }], t });
  m.fuegos(g, c, t, m.FUEGOS);
  k.atmosfera(g, t, 0, 0, { n: 70, color: "255,150,80", al: 0.7, sube: 60, semilla: 5 });
  m.acabado(g, t, { bloom: 0.45, vineta: 0.75, color: "rgba(255,60,40,0.08)" });
}
