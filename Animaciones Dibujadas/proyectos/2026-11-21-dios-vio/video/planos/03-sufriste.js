import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…son los que menos saben cuánto sufriste.» Barrido: ellas ríen en su luz, sin mirar; la cámara cruza a la
// oscuridad, donde está ella sola en el suelo, llorando; golpe de zoom en «sufriste».
export const desde = "son";
export const entrada = "barrido";
const Tson = f(1).t("son"), Tsab = f(1).t("saben"), Tsuf = f(1).t("sufriste"), Tfin = f(2).inicio;
const cx = cl([[Tson, 540], [Tsab - 0.1, 600], [Tsuf - 0.2, 1500], [Tfin, 1520]]), cy = cl([[Tson, 1250], [Tsab - 0.1, 1250], [Tsuf - 0.2, 1400], [Tfin, 1390]]), cz = cl([[Tson, 1.05], [Tsab - 0.1, 1.05], [Tsuf - 0.2, 1.7], [Tfin, 1.8]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: cz(t) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tsuf, 0.07));
  p.escenaSala(g, t, c, { risa: 1, ella: true });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4 });
}
