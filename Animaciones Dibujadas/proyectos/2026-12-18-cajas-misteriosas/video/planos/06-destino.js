// «Dentro de cada caja se encontraba el destino de su propietario.» La tapa de una caja dorada se abre sola, sale luz
// dorada y suben flotando tres destinos en miniatura: un médico, un millonario y un trabajador. La cámara se asoma.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(4).inicio;
export const entrada = "barrido-v";
const F4 = m.f(4), T0 = F4.inicio, Td = F4.t("destino"), Tfin = m.f(5).inicio;
const cam = k.ruta([[T0, { pos: [0, 9, 9], mira: [0, 1.5, 0] }], [Tfin, { pos: [0, 9.5, 8.5], mira: [0, 3.6, 0] }]]);
const figuras = [k.ROPAS.medico, k.ROPAS.empresario, k.ROPAS.obrero];
export function dibuja(g, t) {
  const l = [];
  const abre = 0.5 * k.suave(k.tramo(t, T0 + 0.1, Td));
  k.cajaDestino(l, { pos: [0, 0, 0], lado: 4, material: "oro", abierta: abre });
  figuras.forEach((ropa, i) => {
    const u = k.entra(k.tramo(t, Td - 0.3 + i * 0.25, Td + 0.5 + i * 0.25));
    if (u <= 0) return;
    k.muneco(l, { pos: [(i - 1) * 1.6, 2 + 3.2 * u, 0.4], rumbo: 0.4 * Math.sin(t * 2 + i), esc: 0.38, ropa, cara: "feliz", sombra: false });
  });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: { y: 0, color: "#2a2230" }, niebla: [40, 200], luces: [{ pos: [0, 4, 0], color: [255, 190, 90], radio: 14, fuerza: 0.7 * abre }] });
  m.brilloEn(g, c, [0, 3.4, 0], 12, "255,200,100", 0.6 * abre);
  m.brilloEn(g, c, [0, 5.5, 0], 6, "255,230,170", 0.35 * k.tramo(t, Td - 0.3, Td + 0.4));
  k.rayosLuz(g, t, k.punto3d(c, [0, 3.4, 0])?.x ?? 540, k.punto3d(c, [0, 3.4, 0])?.y ?? 1000, -Math.PI / 2, 520, 1100, 0.35 * abre, "255,210,130");
  m.acabado(g, t, { bloom: 0.3 });
}
