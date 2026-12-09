import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Confía en Dios, incluso cuando sus planes sean diferentes a los tuyos. Amén.» Zoom: dos puertas: la suya, cerrada;
// la de Dios, abierta y llena de luz. Ella camina hacia la luz y entra. «AMÉN».
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "zoom";
const T0 = f(10).inicio, Tdios = f(10).t("dios"), Tpla = f(10).t("planes"), Tdif = f(10).t("diferentes"), Tamen = f(11).t("amen"), FIN = v.duracion;
const xEn = (t) => mz(120, 860, su(tr(t, Tdios, Tamen - 0.1)));
const cam = (t) => { const u = su(tr(t, Tdif, FIN)); return { x: mz(540, 820, u), y: mz(1250, 1180, u), z: mz(0.72, 1.05, u) }; };
export function dibuja(g, t) {
  const c = cam(t), abre = su(tr(t, T0, Tdios + 0.4)), x = xEn(t), anda = t > Tdios && t < Tamen - 0.1;
  const entra = su(tr(t, Tamen - 0.6, Tamen + 0.3));
  p.escenaPasillo(g, t, c, { puertas: [{ x: 200, abre: 0, luz: 0.25, w: 360, h: 760 }, { x: 860, abre: 0.85 * abre, luz: 1.4, w: 360, h: 760 }], gente: [{ P: anda ? k.andando((t - Tdios) * 6) : k.postura("de pie", "mira arriba", su(tr(t, Tamen - 0.3, Tamen + 0.3))), x, vida: !anda, triste: 0.3 * (1 - abre), al: 1 - 0.6 * entra }] });
  const sx = 540 + (860 - c.x) * c.z, sy = 960 + (1250 - c.y) * c.z;
  k.rayosLuz(g, t, sx, sy - 400 * c.z, Math.PI, 700 * c.z, 1200 * c.z, 0.7 * abre);
  k.palabraAnimada(g, "AMÉN", 540, 720, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 + 0.2 * entra, velo: entra });
}
