// «...descubrí algo aterrador.» Su cara de frente, bañada por la luz azul que sale de la puerta: los ojos muy abiertos.
// La cámara se acerca despacio.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(17).t("descubri");
export const entrada = "destello";
const F = m.f(17), T0 = F.t("descubri"), Tfin = m.f(18).inicio;
export function dibuja(g, t) {
  const l = [];
  m.prota(l, { pos: [0, 0, 0], cara: "susto", parpadeo: 0, mira: [0, -0.2], pose: { ...k.POSE_QUIETA, bi: [0.3, 0.2], bd: [0.3, 0.2] } });
  const u = k.suave(k.tramo(t, T0, Tfin));
  const c = k.mira([0.4 - 0.3 * u, 4.9, 6.5 - 2.2 * u], [0, 4.7, 0]);
  g.fillStyle = "#020812"; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 540, 900, 2600, "90,170,255", 0.5);
  k.pinta3d(g, c, l, { cielo: false, suelo: false, sombras: false, luces: [{ pos: [0, 5, 6], color: [90, 180, 255], radio: 12, fuerza: 1.2 }] });
  k.atmosfera(g, t, 0, 0, { n: 40, color: "150,210,255", al: 0.6 });
  m.acabado(g, t, { bloom: 0.4, vineta: 0.8 });
}
