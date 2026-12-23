// «Para restaurar la protección, un habitante deberá permanecer fuera para siempre.» La pantalla grande, roja, escribe
// el mensaje; él, de espaldas en primer plano, lo lee. La cámara se acerca despacio.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(10).inicio;
export const entrada = "barrido";
const F = m.f(10), T0 = F.inicio, Tfin = m.f(11).inicio;
const LINEAS = ["PARA RESTAURAR", "LA PROTECCIÓN,", "UN HABITANTE DEBERÁ", "PERMANECER FUERA", "PARA SIEMPRE"];
export function dibuja(g, t) {
  const l = m.cabina(t);
  const u = k.tramo(t, T0, F.t("siempre") + 0.3);
  k.caja(l, { pos: [0, 11.5, -17.4], tam: [20, 11, 0.4], color: "#12040a", emite: 1, sombra: false, deco: { frente: m.mensaje(LINEAS, u, t) } });
  m.boton(l, { pos: [0, 0, 0], brillo: 0.5 });
  m.prota(l, { pos: [-1.5, 0, -6], rumbo: Math.PI, cara: "sorpresa" });
  m.alcalde(l, { pos: [3.5, 0, -4.5], rumbo: Math.PI - 0.2, cara: "triste" });
  const c = k.ruta([[T0, { pos: [-3, 6.5, 4], mira: [0, 9, -17] }], [Tfin, { pos: [-1.5, 6.8, 3], mira: [0, 11, -17] }]])(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: m.SUELO_CABINA, niebla: [80, 300], luces: [{ pos: [0, 12, -12], color: [255, 40, 40], radio: 30, fuerza: 1.0 }] });
  m.brilloEn(g, c, [0, 11.5, -17], 22, "255,40,40", 0.3 + 0.1 * Math.sin(t * 6));
  m.acabado(g, t, { bloom: 0.4, vineta: 0.75 });
}
