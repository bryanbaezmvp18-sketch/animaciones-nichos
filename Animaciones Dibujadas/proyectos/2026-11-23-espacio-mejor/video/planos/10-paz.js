import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as re from "../recuerdos.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const SENTADA_FOTO = k.postura("sentada", null, 0, { brazoA: 0.6, codoA: 0.2, brazoB: 0.55, codoB: 0.25, cuello: 0.45, torso: 0.2 });
// «…tu paz, tu tranquilidad…» Barrido a la ventana: amanece; ella respira tranquila; «PAZ».
export const desde = "paz";
export const entrada = "barrido";
const T0 = f(6).t("paz"), Ttra = f(6).t("tranquilidad"), Tfin = f(6).t("hasta");
const P0 = k.postura("de pie"), CAD = [470, 1640 - k.alturaCadera(P0)];
const cam = (t) => ({ x: mz(660, 640, su(tr(t, T0, Tfin))), y: mz(1060, 1000, su(tr(t, T0, Tfin))), z: mz(1.0, 1.12, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), alba = su(tr(t, T0 - 0.3, Ttra));
  co.escenaCuarto(g, t, c, { P: k.conVida(k.postura("de pie", "mira arriba", 0.4), t, 3, 2.2), cadera: CAD, triste: 0, antes(g) {
    g.save(); g.beginPath(); g.rect(611, 611, 378, 558); g.clip();
    const sg = g.createLinearGradient(0, 611, 0, 1169); sg.addColorStop(0, `rgba(122,63,58,${alba})`); sg.addColorStop(1, `rgba(242,166,90,${alba})`);
    g.fillStyle = sg; g.fillRect(611, 611, 378, 558); k.brillo(g, 820, 1100, 420, "255,214,150", alba); g.restore();
    k.luzCalida(g, 760, 1200, 900, 0.8 * alba);
  } });
  k.palabraAnimada(g, "PAZ", 540, 1560, t, T0 + 0.05, { tam: 150 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
