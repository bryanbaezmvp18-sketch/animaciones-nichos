import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Los sabios continuaron su camino, siguiendo la estrella» Barrido hacia abajo: de noche, la caravana avanza bajo la estrella, que deja una estela que marca el camino.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido-abajo";
const T0 = f(7).inicio, Tfin = f(7).t("encontrar");
export function dibuja(g, t) {
  p.cieloNoche(g, t, { n: 130 });
  const sx = mz(300, 800, u(t)); p.estrellaBelen(g, t, sx, 450, 55, 1, { estela: [sx - 400, 380] });
  k.haz(g, sx, 480, 1300, "255,236,180", 0.25, 120);
  p.dunas(g, t, t * 0.6);
  const pa = t * 4, x0 = mz(60, 360, u(t));
  for (let i = 2; i >= 0; i--) p.sabioEnCamello(g, t, i, x0 + i * 260, 1830 - i * 25, 0.68, pa + i);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
