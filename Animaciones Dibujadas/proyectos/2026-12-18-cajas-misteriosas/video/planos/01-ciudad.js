// «En este mundo, todos recibíamos una caja misteriosa...» Vista aérea de la ciudad de bloques: llueven cajas doradas,
// plateadas y de madera del cielo; la cámara se lanza en picada por la avenida hacia el hospital.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = 0;
const C = m.ciudad({ semilla: 3, radio: 6 });
const r = k.azar(12), lluvia = [];
for (let i = 0; i < 70; i++) lluvia.push({ x: (r() - 0.5) * 300, z: -260 + r() * 300, v: 30 + r() * 25, o: r() * 8, mat: ["oro", "plata", "madera"][i % 3], rot: r() * 6, lado: 4 + r() * 3 });
const T1 = m.f(1).t("caja");
const cam = k.ruta([[0, { pos: [70, 250, 150], mira: [0, 30, -60] }], [T1 * 0.55, { pos: [20, 90, 40], mira: [0, 20, -100] }], [T1 + 0.1, { pos: [0, 22, -70], mira: [0, 18, -150] }]]);
export function dibuja(g, t) {
  const l = C.cajas.slice();
  for (const b of lluvia) {
    const y = 260 - ((b.v * (t + b.o)) % 300);
    k.cajaDestino(l, { pos: [b.x, y, b.z], lado: b.lado, material: b.mat, rumbo: b.rot + t * 1.5, sombra: false });
  }
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.dia, suelo: { y: 0, color: "#7f9a6c" }, niebla: [320, 1600] });
  for (const b of lluvia) { if (b.mat !== "oro") continue; const y = 260 - ((b.v * (t + b.o)) % 300); m.brilloEn(g, c, [b.x, y + 1, b.z], b.lado * 3, "255,210,120", 0.6); }
  m.acabado(g, t, { bloom: 0.35 });
}
export const desenfoque = (t) => 0.6 * k.tramo(t, 0, 0.4) * (1 - k.tramo(t, T1 - 0.4, T1));
