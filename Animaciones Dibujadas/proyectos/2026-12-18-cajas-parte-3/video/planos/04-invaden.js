// «Las criaturas comenzaron a invadir la ciudad.» A ras de suelo en la avenida: tres criaturas avanzan entre los
// edificios hacia la cámara; cada pisada sacude la imagen y levanta polvo. Fuegos al fondo.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(3).inicio;
export const entrada = "zoom";
const T0 = m.f(3).inicio, Tfin = m.f(4).inicio;
const PASO = 3.2;  // pisadas por segundo / π
export const pisadas = Array.from({ length: 7 }, (_, i) => T0 + 0.15 + i * (Math.PI / PASO));
const B = [[0, -75, 1.5, 0], [-14, -50, 1.1, 1.3], [15, -60, 1.2, 2.1]];
export function dibuja(g, t) {
  const l = m.CIUDAD_NOCHE.cajas.concat(m.CALLE_ROTA);
  const pos = B.map(([x, z, e, f]) => [x, 0, z + (t - T0) * 9 * e]);
  B.forEach(([, , e, f], i) => m.monstruo(l, { pie: pos[i], esc: e, t: t + f, anda: (t - T0) * PASO + f }));
  const golpe = Math.max(0, ...pisadas.map((p) => k.pulso(t, p, 0.12)));
  const c = k.mira([3 + 0.4 * golpe * Math.sin(t * 60), 3 + 0.4 * golpe, 30], [0, 22, -60]);
  k.pinta3d(g, c, l, { cielo: m.CIELO_ROJO, suelo: { y: 0, color: "#3a3430", rejilla: 6 }, niebla: [40, 500], t });
  m.fuegos(g, c, t, m.FUEGOS);
  B.forEach(([, , e, f], i) => m.ojosMonstruo(pos[i], e, 0, (t - T0) * PASO + f).forEach((o) => m.brilloEn(g, c, o, 5 * e, "255,40,20", 1)));
  k.atmosfera(g, t, 0, 0, { n: 60, color: "200,170,150", al: 0.5 + 0.5 * golpe, sube: 30, semilla: 3 });
  m.acabado(g, t, { bloom: 0.45, vineta: 0.75 });
}
