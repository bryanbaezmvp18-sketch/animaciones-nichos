import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «…has pedido una señal, has esperado un milagro…» Barrido a la ventana: ella levanta la vista; afuera, el cielo vacío.
// En «milagro» la cámara gira deprisa (con desenfoque) hasta el reloj, y las agujas corren horas.
const f2 = v.frase(2), Tsen = f2.t("senal"), Tesp = f2.t("esperado"), Tmil = f2.t("milagro"), Tpero = f2.t("pero");
export const desde = "senal";
export const entrada = "barrido";
const A = Tmil - 0.28, B = Tmil + 0.08;
const cx = cl([[Tsen, 690], [A, 790], [B, m.RELOJ[0] + 40], [Tpero, m.RELOJ[0] + 40]]), cy = cl([[Tsen, 960], [A, 900], [B, m.RELOJ[1] + 30], [Tpero, m.RELOJ[1] + 30]]);
const cz = cl([[Tsen, 1.5], [A, 1.7], [B, 3.3], [Tpero, 3.7]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: cz(t) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, B, 0.05));
  escenaCuarto(g, t, c, { P: k.postura("arrodillada", "orando arriba", su(tr(t, Tsen - 0.1, Tsen + 0.5))), triste: 0.8, reloj: 6 * su(tr(t, B, Tpero + 0.1)) });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
