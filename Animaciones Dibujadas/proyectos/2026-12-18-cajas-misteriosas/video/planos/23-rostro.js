// «Pero lo más aterrador fue encontrar una pantalla con mi rostro y un mensaje que decía:» Él camina entre las pantallas
// del fondo, de espaldas; una pantalla enorme se enciende y aparece su propia cara.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(20).inicio;
export const entrada = "destello";
const F = m.f(20), T0 = F.inicio, Tr = F.t("rostro"), Tfin = m.f(21).inicio;
const L = [];
k.caja(L, { pos: [0, 30, -20], tam: [120, 60, 2], color: "#0c1524" });
for (const x of [-17, 17]) k.caja(L, { pos: [x, 14, -18], tam: [7, 10, 1], color: "#0a2a44", emite: 1, sombra: false, deco: { frente: (g) => { g.fillStyle = "#04121f"; g.fillRect(0, 0, 100, 100); g.fillStyle = "#28b8ff"; for (let i = 0; i < 8; i++) g.fillRect(10, 12 + i * 10, 30 + ((i * 37) % 50), 4); } } });
const cam = k.ruta([[T0, { pos: [3, 6, 20], mira: [0, 8, -18] }], [Tfin, { pos: [1.5, 5.5, 12], mira: [0, 10, -18] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  const on = k.tramo(t, Tr - 0.1, Tr + 0.2);
  const anda = k.tramo(t, T0, Tr);
  const cara = m.retrato("prota", t, (q) => m.prota(q, { cara: "normal", parpadeo: m.parpadeo(t, 8) }), { cielo: "#0b2338" });
  k.caja(l, { pos: [0, 12, -18.6], tam: [26, 20, 0.6], color: "#05070c", emite: 1, sombra: false, deco: { frente: on > 0 ? m.enPantalla(cara, { y0: 420, alto: 900 }) : (g) => { g.fillStyle = "#05070c"; g.fillRect(0, 0, 100, 100); } } });
  m.prota(l, { pos: [0.5, 0, 2 - 6 * anda], rumbo: Math.PI, pose: anda < 1 ? k.poseAnda((t - T0) * 8) : k.POSE_QUIETA });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: { y: 0, color: "#0b111c", rejilla: 6, colorRejilla: "rgba(60,160,255,0.25)" }, niebla: [80, 300], luces: [{ pos: [0, 10, -14], color: [80, 170, 255], radio: 30, fuerza: 0.9 * on }] });
  m.brilloEn(g, c, [0, 12, -18], 40, "80,170,255", 0.3 * on);
  m.acabado(g, t, { bloom: 0.45, vineta: 0.7 });
}
