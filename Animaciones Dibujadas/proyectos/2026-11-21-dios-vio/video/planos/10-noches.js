import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…y cada noche en la que lloraste en silencio.» Barrido a la ventana: la luna cruza el cielo noche tras noche (tres
// veces); ella, encorvada al borde de la cama.
export const desde = (vv) => vv.frase(5).t("cada", 2);
export const entrada = "barrido";
const T0 = f(5).t("cada", 2), Tfin = f(6).inicio;
const cam = (t) => { const u = su(tr(t, T0, Tfin)); return { x: mz(640, 600, u), y: mz(1060, 1080, u), z: mz(0.9, 0.98, u) }; };
export function dibuja(g, t) {
  const c = cam(t), u = tr(t, T0, Tfin - 0.15) * 3;
  p.escenaCuarto(g, t, c, { P: k.postura("encorvada", "cara en las manos", su(tr(t, T0, T0 + 0.8))), luna: u % 1 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
