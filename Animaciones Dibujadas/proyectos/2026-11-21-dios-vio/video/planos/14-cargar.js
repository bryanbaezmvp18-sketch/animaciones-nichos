import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…deja de cargar con lo que te hicieron» Barrido: de pie, encorvada bajo un saco pesado; en «hicieron» se le cae de
// la espalda y se endereza.
export const desde = "deja";
export const entrada = "barrido";
const T0 = f(8).t("deja"), Tcar = f(8).t("cargar"), Thic = f(8).t("hicieron"), Tper = f(8).t("permite");
const CAD = [420, 0];
const cam = (t) => { const u = su(tr(t, T0, Tper)); return { x: mz(420, 440, u), y: mz(1200, 1140, u), z: mz(1.3, 1.45, u) }; };
export function dibuja(g, t) {
  const c = cam(t), suelta = su(tr(t, Thic - 0.15, Thic + 0.35)), cae = Math.max(0, t - Thic + 0.1);
  const P = k.postura("de pie", "mira arriba", suelta * 0.6, { torso: 0.45 * (1 - suelta), cuello: 0.35 * (1 - suelta) });
  p.escenaCuarto(g, t, c, { P, cadera: [CAD[0], 1640 - k.alturaCadera(P)], luna: 0.8, oscuro: 0.1, extra(g, s) {
    const x = s.hombro[0] - 70 - cae * 120, y = s.hombro[1] + 60 + 900 * cae * cae;
    p.saco(g, x, Math.min(1560, y), 0.9, -0.2 - cae * 1.5);
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
