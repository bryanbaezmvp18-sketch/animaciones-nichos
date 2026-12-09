import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…de los accidentes y de las malas intenciones.» Barrido al cruce: un auto viene rápido y frena justo ante la luz que
// la cubre; el semáforo en rojo. La cámara gira al callejón: una sombra se acerca y la luz la hace retroceder.
export const desde = (vv) => vv.frase(4).t("de", 2);
export const entrada = "barrido";
const T0 = f(4).t("de", 2), Tacc = f(4).t("accidentes"), Ty = f(4).t("y"), Tmal = f(4).t("malas"), Tint = f(4).t("intenciones"), Tfin = f(5).inicio;
const xAuto = (t) => mz(1700, 860, k.entra(tr(t, T0 - 0.1, Tacc + 0.25)));
const cx = cl([[T0, 620], [Ty - 0.1, 640], [Ty + 0.35, -560], [Tfin, -600]]);
const cam = (t) => ({ x: cx(t), y: 1250, z: 0.9 });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tacc + 0.25, 0.06));
  const atras = su(tr(t, Tint, Tfin));
  p.escenaCalle(g, t, c, { hora: 0, semaforo: { x: 330, rojo: 1 }, autos: [{ x: xAuto(t), mira: -1 }], gente: [
    { P: k.postura("de pie"), x: 450, triste: 0 },
    { P: atras > 0.05 ? k.andando(-(t - Tint) * 6) : k.andando((t - Ty) * 5), x: mz(-1100, -780, tr(t, Ty, Tint)) - 260 * atras, vida: false, ropa: p.SOMBRA, triste: 0, al: 1 - 0.7 * atras },
  ], extra(g) {
    p.cupula(g, t, 450, p.SUELO - 120, 470, 1);
    const luz = su(tr(t, Tmal, Tint + 0.2));
    if (luz > 0) { k.luzCalida(g, -620, p.SUELO - 400, 600, luz); g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,236,200,${0.7 * luz})`; g.lineWidth = 10; g.beginPath(); g.moveTo(-600, p.SUELO - 900); g.lineTo(-600, p.SUELO - 120); g.stroke(); g.restore(); }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
