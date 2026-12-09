import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Si hoy encuentro dificultades, dame fuerzas para superarlas.» Corte: sube una escalera empinada, despacio y
// cansada; en «fuerzas» la luz entra en ella y sube rápido hasta arriba.
export const desde = (vv) => vv.frase(6).inicio;
const T0 = f(6).inicio, Tdif = f(6).t("dificultades"), Tfue = f(6).t("fuerzas"), Tsup = f(6).t("superarlas"), Tfin = f(7).inicio;
const paso = (t) => t < Tfue ? 2.2 * tr(t, T0, Tfue) : 2.2 + (p.PELDANO.n - 1 - 2.2) * su(tr(t, Tfue, Tsup + 0.3));
const pos = (t) => { const s = paso(t), i = Math.floor(s), u = s - i; const [x0, y0] = p.escalon(i), [x1, y1] = p.escalon(Math.min(p.PELDANO.n - 1, i + 1)); return [mz(x0, x1, u) + 60, mz(y0, y1, su(u)) - p.PELDANO.h]; };
const cam = (t) => { const [x, y] = pos(t); return { x: x + 120, y: y - 220, z: 1.0 }; };
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = cam(t), [x, y] = pos(t), fuerza = su(tr(t, Tfue - 0.1, Tfue + 0.4));
  const P = t > Tsup + 0.4 ? k.postura("de pie", "mira arriba", 0.6) : k.andando((t - T0) * (fuerza > 0.5 ? 9 : 4), 1.2);
  const Pc = { ...P, torso: P.torso + 0.35 * (1 - fuerza) };
  p.escenaEscalera(g, t, c, { cima: fuerza, gente: [{ P: Pc, x, y: y - k.alturaCadera(Pc) + 26, vida: false, triste: 0.8 * (1 - fuerza) }], extra(g, ss) {
    if (fuerza > 0) { k.luzCalida(g, ss[0].pecho[0], ss[0].pecho[1], 420, 0.9 * fuerza); k.brillo(g, ss[0].pecho[0], ss[0].pecho[1], 200, "255,226,170", fuerza * (1 - 0.5 * su(tr(t, Tsup, Tfin)))); }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
