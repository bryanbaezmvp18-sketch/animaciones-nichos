// «…de algo que vivía fuera de la ciudad.» La pantalla de cerca: detrás de la muralla se mueven sombras enormes con
// ojos rojos, que se acercan.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(5).t("protegian");
export const entrada = "zoom";
const F = m.f(5), T0 = F.t("protegian"), Tfin = m.f(6).inicio;
export function dibuja(g, t) {
  const l = [];
  const u = k.suave(k.tramo(t, T0, Tfin));
  k.caja(l, { pos: [0, 0, 0], tam: [22, 13, 0.4], color: "#05070c", emite: 1, sombra: false, deco: { frente: m.sombrasTrasMuralla(t, u) } });
  const c = k.mira([0.4 * Math.sin(t), 0, 17 - 3 * u], [0, 0, 0]);
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  k.pinta3d(g, c, l, { cielo: false, suelo: false, sombras: false });
  const ojos = 0.5 + 0.5 * Math.sin(t * 6);
  k.brillo(g, 540, 960, 900, "255,40,30", 0.15 + 0.1 * ojos);
  m.acabado(g, t, { bloom: 0.5, vineta: 0.9, grano: 0.1 });
}
