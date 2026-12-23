// «En este mundo, todos recibíamos una caja que decidía nuestro destino…» Recuerdo rápido: sobre la ciudad llueven
// cajas doradas, plateadas y de madera; la cámara baja deprisa entre los edificios.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = 0;
const C = m.ciudad({ semilla: 3, radio: 6 });
const r = k.azar(12), lluvia = [];
for (let i = 0; i < 70; i++) lluvia.push({ x: (r() - 0.5) * 300, z: -260 + r() * 300, v: 30 + r() * 25, o: r() * 8, mat: ["oro", "plata", "madera"][i % 3], rot: r() * 6, lado: 4 + r() * 3 });
const T1 = m.f(1).t("excepto");
const cam = k.ruta([[0, { pos: [-60, 200, 140], mira: [0, 30, -60] }], [T1, { pos: [8, 40, 10], mira: [0, 20, -120] }]]);
export function dibuja(g, t) {
  const l = C.cajas.slice();
  for (const b of lluvia) { const y = 260 - ((b.v * (t + b.o)) % 300); k.cajaDestino(l, { pos: [b.x, y, b.z], lado: b.lado, material: b.mat, rumbo: b.rot + t * 1.5, sombra: false }); }
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.tarde, suelo: { y: 0, color: "#7f9a6c" }, niebla: [320, 1600] });
  for (const b of lluvia) { if (b.mat !== "oro") continue; const y = 260 - ((b.v * (t + b.o)) % 300); m.brilloEn(g, c, [b.x, y + 1, b.z], b.lado * 3, "255,210,120", 0.6); }
  m.acabado(g, t, { bloom: 0.35, color: "rgba(255,150,80,0.15)" });
}
export const desenfoque = (t) => 0.5 * k.tramo(t, 0, 0.3);
