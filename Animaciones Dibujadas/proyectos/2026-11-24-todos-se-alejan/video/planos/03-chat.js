import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// una cámara cenital (con giro): { x, y, z, rot }
const camArriba = (g, c) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); g.save(); g.translate(540, 960); g.rotate(c.rot || 0); g.scale(c.z, c.z); g.translate(-c.x, -c.y); };
// «…hoy ni siquiera preguntan cómo estás.» Barrido a la pantalla de su celular: el grupo «Amigos»; el mensaje viejo
// «¡Siempre contigo!»; el suyo, «¿Alguien quiere hablar?»: visto por todos; alguien escribe… y deja de escribir.
export const desde = "hoy";
export const entrada = "barrido";
const T0 = f(2).t("hoy"), Tpre = f(2).t("preguntan"), Tcom = f(2).t("como"), Tfin = f(3).inicio;
const MSJ = [{ texto: "¡Siempre contigo! ❤", mio: false, t0: T0 - 1, hora: "hace 3 meses" }, { texto: "¿Alguien quiere hablar?", mio: true, t0: T0 + 0.2, hora: "23:48" }];
export function dibuja(g, t) {
  const s = mz(1.0, 1.08, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1100); g.scale(s, s); g.translate(-540, -1100);
  p.chat(g, t, MSJ.map((x) => ({ ...x, texto: x.texto.replace(" ❤", "") })), su(tr(t, Tpre - 0.1, Tpre + 0.1)) * (1 - su(tr(t, Tcom + 0.1, Tcom + 0.3))), t > T0 + 0.6 ? "Visto por 7" : null);
  g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.4 });
}
