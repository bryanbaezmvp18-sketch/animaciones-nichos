// «En ese momento comprendí que mi caja no contenía mi destino…» Él, de frente, levanta la llave dorada y la mira con
// determinación; la llave brilla delante de su cara.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(22).inicio;
export const entrada = "barrido";
const F = m.f(22), T0 = F.inicio, Tc = F.t("comprendi"), Tfin = m.f(23).inicio;
export function dibuja(g, t) {
  const l = [];
  const sube = k.suave(k.tramo(t, T0, Tc + 0.3));
  m.prota(l, { pos: [0, 0, 0], cara: t < Tc ? "sorpresa" : "decidido", parpadeo: m.parpadeo(t, 8), mira: [0, 0.3 * (1 - sube)], pose: { ...k.POSE_QUIETA, bd: [0.4 + 1.3 * sube, -0.35 * sube] } });
  m.llave(l, { pos: [0.45, 2.6 + 1.9 * sube, 0.6 + 1.1 * sube], M: k.mulM(k.rotY(0.4 * Math.sin(t)), k.rotZ(0.25)), tam: 0.9 });
  const c = k.mira([0.6, 5.0, 7.2 - 0.8 * k.tramo(t, T0, Tfin)], [0.1, 4.6, 0]);
  g.fillStyle = "#03060d"; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 540, 820, 2200, "70,150,255", 0.35);
  k.pinta3d(g, c, l, { cielo: false, suelo: false, sombras: false, luces: [{ pos: [0.6, 4.5, 2], color: [255, 200, 90], radio: 5, fuerza: 1.2 * sube }] });
  m.brilloEn(g, c, [0.45, 2.6 + 1.9 * sube, 0.6 + 1.1 * sube], 1.6, "255,210,110", 0.5 + 0.4 * sube);
  m.acabado(g, t, { bloom: 0.45, vineta: 0.8 });
}
