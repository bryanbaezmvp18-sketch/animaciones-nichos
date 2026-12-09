import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…algún día podrías comprender que también merecías paz.» Barrido a la ventana: amanece; ella de pie, respira
// tranquila; «PAZ».
export const desde = (vv) => vv.frase(7).t("algun");
export const entrada = "barrido";
const T0 = f(7).t("algun"), Tcom = f(7).t("comprender"), Tpaz = f(7).t("paz"), Tfin = f(8).inicio;
const P0 = k.postura("de pie"), CAD = [470, 1640 - k.alturaCadera(P0)];
const cam = (t) => ({ x: mz(660, 640, su(tr(t, T0, Tfin))), y: mz(1060, 1000, su(tr(t, T0, Tfin))), z: mz(1.0, 1.15, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), alba = su(tr(t, T0, Tpaz + 0.3));
  co.escenaCuarto(g, t, c, { P: k.conVida(k.postura("de pie", "mira arriba", su(tr(t, Tcom, Tpaz)) * 0.5), t, 3, 2.2), cadera: CAD, triste: 1 - alba, antes(g) {
    g.save(); g.beginPath(); g.rect(611, 611, 378, 558); g.clip();
    const sg = g.createLinearGradient(0, 611, 0, 1169); sg.addColorStop(0, `rgba(122,63,58,${alba})`); sg.addColorStop(1, `rgba(242,166,90,${alba})`);
    g.fillStyle = sg; g.fillRect(611, 611, 378, 558);
    k.brillo(g, 820, 1100, 420, "255,214,150", alba);
    g.restore();
    k.luzCalida(g, 760, 1200, 900, 0.8 * alba);
  } });
  k.palabraAnimada(g, "PAZ", 540, 1560, t, Tpaz - 0.02, { tam: 150 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
