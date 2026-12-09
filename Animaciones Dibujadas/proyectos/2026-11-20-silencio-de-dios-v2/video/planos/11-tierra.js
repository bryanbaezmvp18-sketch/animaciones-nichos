import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escena, momentos as r, SEM } from "../tierra.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «A veces, mientras tú esperas una respuesta…» Zoom: la casa de noche con su ventana encendida; la cámara baja
// deprisa bajo la tierra oscura.
const T0 = v.frase(6).inicio;
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "zoom";
const cx = cl([[T0, -150], [r.Tmien, -120], [r.Tdios, 40]]), cy = cl([[T0, -330], [r.Tmien, -300], [r.Tdios - 0.1, 640]]), cz = cl([[T0, 1.05], [r.Tmien, 1.0], [r.Tdios, 0.88]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: cz(t) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = cam(t);
  escena(g, t, c);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4, bokeh: 0.4 });
}
