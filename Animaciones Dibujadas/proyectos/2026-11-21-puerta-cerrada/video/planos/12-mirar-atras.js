import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Pero algún día podrías mirar atrás y agradecer por aquello que no se dio.» Barrido a un camino al amanecer: camina;
// en «atrás» se gira y mira la puerta cerrada, lejos y pequeña; en «agradecer», la mano al pecho.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tmir = f(8).t("mirar"), Tatr = f(8).t("atras"), Tagr = f(8).t("agradecer"), Tfin = f(9).inicio;
const xEn = (t) => mz(-500, 100, Math.min(1, (t - T0) / (Tatr - T0)));
const cam = (t) => { const u = su(tr(t, Tatr - 0.2, Tagr + 0.3)); const x = xEn(t); return { x: mz(x + 60, x - 650, u), y: mz(p.yCamino(x) - 330, p.yCamino(x) - 250, u), z: mz(1.0, 0.62, u) }; };
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = cam(t), x = xEn(t), anda = t < Tatr;
  const P = anda ? k.andando((t - T0) * 7) : k.postura("de pie", "mano al pecho", su(tr(t, Tagr - 0.1, Tagr + 0.4)));
  p.camino(g, t, c, su(tr(t, T0, Tfin)) * 0.8 + 0.2, (g) => {
    const PP = anda ? P : k.conVida(P, t, 3);
    k.persona(g, x, p.yCamino(x) - k.alturaCadera(PP) * 0.8, PP, { esc: 0.8, t, mira: anda ? 1 : -1, triste: anda ? 0.5 : 0 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
