import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Un día descubrirás que las manos que te cuidaron» Desde el fotograma 0 la cámara entra deprisa hacia las manos de su
// mamá joven, que mecen al bebé en el cuarto; luz cálida de ventana.
export const desde = () => 0;
export const entrada = "corte";
const T1 = f(1).t("cuidaron");
const cam = (t) => ({ z: mz(1.25, 1.75, k.entra(tr(t, 0, 1.2))) * mz(1, 1.08, tr(t, 1.1, T1)) });
export function dibuja(g, t) {
  const z = cam(t).z;
  p.zoomEn(g, 540, 1350, z, () => {
    p.fondo(g, "cuarto-nina", t, 0, T1, { z0: 1.05, z1: 1.1, tinte: "255,190,120", tinteAl: 0.2 });
    k.rayosLuz(g, t, 900, 300, 2.4, 500, 1600, 0.45);
    const s = Q(g, t, p.MAMAJ, 540, 1880, 1.15, { cara: "sonrie", pose: "carga", giro: 0.1, semilla: 3 });
    const [mx, my] = p.medio(s);
    k.bebe(g, t + Math.sin(t * 2.2) * 0.1, mx, my - 20 + Math.sin(t * 2.2) * 8, 1.15, { cara: "paz" });
    k.brillo(g, mx, my, 360, "255,214,150", 0.35 + 0.15 * Math.sin(t * 3));
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.6 });
}
