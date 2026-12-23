// «Tu destino no está escrito».» La nota, de cerca, iluminada por la luz dorada de la caja: la frase se va escribiendo
// a mano mientras la voz la dice.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(11).inicio;
export const entrada = "zoom";
const F = m.f(11), T0 = F.inicio, Tfin = m.f(12).inicio;
const cam = k.ruta([[T0, { pos: [0.25, 0.1, 2.5], mira: [0, 0, 0] }], [Tfin, { pos: [-0.15, 0, 2.15], mira: [0, 0, 0] }]]);
export function dibuja(g, t) {
  const l = [];
  m.nota(l, { pos: [0, 0, 0], M: k.rotZ(0.04 * Math.sin(t * 2)), tam: 1.6, u: k.tramo(t, T0, F.fin + 0.1) });
  const c = cam(t);
  g.fillStyle = "#120c06"; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 540, 1500, 1600, "255,170,70", 0.5);
  k.pinta3d(g, c, l, { cielo: false, suelo: false, sombras: false });
  k.atmosfera(g, t, 0, 0, { n: 50, color: "255,214,150", al: 0.8 });
  m.acabado(g, t, { bloom: 0.4, vineta: 0.7 });
}
