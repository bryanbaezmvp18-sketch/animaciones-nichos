// «...una caja misteriosa al nacer.» La guardería del hospital: bebés en sus cunas lloran; a cada uno le baja del
// techo su caja (dorada, plateada o de madera) y se queda a su lado brillando.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(1).t("caja");
export const entrada = "zoom";
const L = m.guarderia(), T0 = m.f(1).t("caja"), T1 = m.f(2).inicio;
const cam = k.ruta([[T0, { pos: [6, 11, 14], mira: [0, 2.5, 3] }], [T1, { pos: [1, 8.5, 12], mira: [0, 2.8, 4] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  m.CUNAS.forEach(([x, , z], i) => {
    k.muneco(l, { pos: [x - 1.1, 2.95, z], rumbo: Math.PI / 2, tumbado: 1, esc: 0.44, ropa: i % 2 ? k.ROPAS.bebeRosa : k.ROPAS.bebe, cara: (i + Math.floor(t * 2)) % 3 ? "llora" : "normal", pose: { bi: [0.4 + 0.5 * Math.sin(t * 9 + i), 0.4], bd: [0.4 + 0.5 * Math.sin(t * 9 + i + 2), 0.4], pi: [0.2 * Math.sin(t * 7 + i), 0], pd: [0.2 * Math.sin(t * 7 + i + 1), 0] } });
    const u = k.entra(k.tramo(t, T0 + 0.1 + i * 0.12, T0 + 0.7 + i * 0.12));
    k.cajaDestino(l, { pos: [x + 3.6, 2.45 + 14 * (1 - u), z], lado: 1.7, material: m.MATERIAL_CUNA[i], rumbo: 0.3 * (1 - u) });
  });
  k.muneco(l, { pos: [15, 0, -2], rumbo: -0.9, ropa: k.ROPAS.enfermera, cara: "feliz", parpadeo: m.parpadeo(t, 4) });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.interior, suelo: { y: 0, color: "#dfe7ee", rejilla: 4 }, niebla: [80, 300] });
  m.CUNAS.forEach(([x, , z], i) => { if (m.MATERIAL_CUNA[i] === "oro") m.brilloEn(g, c, [x + 3.6, 3.4, z], 6, "255,210,120", 0.5 * k.tramo(t, T0 + 0.6, T0 + 1)); });
  m.acabado(g, t);
}
