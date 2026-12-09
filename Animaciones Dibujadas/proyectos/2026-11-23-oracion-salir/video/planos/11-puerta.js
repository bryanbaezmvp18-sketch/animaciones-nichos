import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…y cada puerta que deba cruzar.» Barrido: llega ante una puerta en la calle (su trabajo); en «puerta» se abre llena
// de luz y en «cruzar» entra.
export const desde = (vv) => vv.frase(5).t("cada", 3);
export const entrada = "barrido";
const T0 = f(5).t("cada", 3), Tpue = f(5).t("puerta"), Tcru = f(5).t("cruzar"), Tfin = f(6).inicio;
const xEn = (t) => mz(300, 780, su(tr(t, T0, Tcru + 0.4)));
const cam = (t) => ({ x: mz(560, 760, su(tr(t, T0, Tfin))), y: 1200, z: mz(1.0, 1.15, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), abre = su(tr(t, Tpue - 0.1, Tpue + 0.5)), entra = su(tr(t, Tcru, Tfin - 0.2));
  p.escenaCalle(g, t, c, { hora: 0, gente: [], extra(g) {
    g.fillStyle = "#5a4a40"; g.fillRect(600, p.SUELO - 1100, 520, 1100 - 200);
    puerta(g, 860, p.SUELO - 200, 260, 560, { abre: 0.9 * abre, luz: 0.6 + abre, t });
    const P = k.andando((t - T0) * 6.5);
    g.save(); g.globalAlpha = 1 - entra; k.persona(g, xEn(t), p.SUELO - 120 - k.alturaCadera(P), P, { t, triste: 0 }); g.restore();
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
