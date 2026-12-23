// «Dentro encontré una llave dorada y una pequeña nota que decía:» La tapa negra cruje y se abre: una luz dorada le
// ilumina la cara; suben flotando una llave dorada y, después, una nota.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(10).inicio;
export const entrada = "destello";
const F = m.f(10), T0 = F.inicio, Tl = F.t("llave"), Tn = F.t("nota"), Tfin = m.f(11).inicio;
export const crujido = T0 + 0.05;
const L = m.cuarto({ noche: true });
const B = [3.2, 3.2, -5.8];
const cam = k.ruta([[T0, { pos: [9.5, 7.5, -1.0], mira: [3.2, 4.2, -4.6] }], [Tl + 0.2, { pos: [8.6, 7.0, -1.6], mira: [3.0, 4.8, -4.6] }], [Tfin, { pos: [8.0, 7.0, -2.2], mira: [3.0, 5.0, -4.6] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  const abre = k.suave(k.tramo(t, T0, T0 + 0.9)) * 0.85;
  m.prota(l, { pos: [2.4, 0, -2.2], rumbo: Math.PI - 0.5, cara: "sorpresa", parpadeo: m.parpadeo(t, 3), pose: { ...k.POSE_QUIETA, bi: [0.9, 0.1], bd: [0.9, 0.1], tronco: 0.15 } });
  k.caja(l, { pos: [3.2, 1.6, -6.0], tam: [3.6, 3.2, 3], color: "#8a5e3c" });
  k.cajaDestino(l, { pos: B, lado: 1.6, material: "negra", abierta: abre, rumbo: Math.PI });
  const ul = k.entra(k.tramo(t, Tl - 0.3, Tl + 0.5)), un = k.entra(k.tramo(t, Tn - 0.3, Tn + 0.5));
  if (ul > 0) m.llave(l, { pos: [B[0] - 0.6 * un, B[1] + 1.0 + 1.8 * ul, B[2]], M: k.mulM(k.rotY(Math.PI + t * 1.6), k.rotZ(0.3)), tam: 1.3 });
  if (un > 0) m.nota(l, { pos: [B[0] + 0.7 * un, B[1] + 1.0 + 1.6 * un, B[2] + 0.1], M: k.mulM(k.rotY(Math.PI - 0.15), k.rotX(-0.1)), tam: 1.3, u: 0 });
  const c = cam(t);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.noche, suelo: { y: 0, color: "#6a5a4a" }, niebla: [60, 200], luces: [{ pos: [B[0], B[1] + 1.5, B[2]], color: [255, 190, 80], radio: 9, fuerza: 2.0 * abre }] });
  m.brilloEn(g, c, [B[0], B[1] + 1.4, B[2]], 6, "255,200,100", 0.8 * abre);
  if (ul > 0) m.brilloEn(g, c, [B[0], B[1] + 2.8, B[2]], 3, "255,220,120", 0.7 * ul);
  const p = k.punto3d(c, [B[0], B[1] + 1, B[2]]);
  if (p) k.rayosLuz(g, t, p.x, p.y, -Math.PI / 2, 420, 900, 0.4 * abre, "255,210,130");
  m.acabado(g, t, { bloom: 0.45, vineta: 0.75, color: "rgba(40,60,140,0.2)" });
}
