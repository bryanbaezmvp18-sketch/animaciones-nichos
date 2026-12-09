import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Y cuando termine este día, permíteme regresar a casa…» Zoom: atardecer: camina hacia su casa, con las ventanas
// encendidas.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "zoom";
const T0 = f(8).inicio, Treg = f(8).t("regresar");
const xEn = (t) => mz(-500, 170, tr(t, T0, Treg + 0.2));
const cam = (t) => ({ x: mz(200, 360, su(tr(t, T0, Treg))), y: 1250, z: mz(0.7, 0.85, su(tr(t, T0, Treg))) });
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaCasaFuera(g, t, c, { hora: 1, gente: [{ P: k.andando((t - T0) * 6.5), x: xEn(t), vida: false, triste: 0 }] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
