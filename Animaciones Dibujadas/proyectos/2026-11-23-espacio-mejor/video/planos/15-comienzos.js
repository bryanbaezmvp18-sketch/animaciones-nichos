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
// «Pero confía… Dios puede transformar tus despedidas en nuevos comienzos.» Destello: la puerta cerrada; en
// «transformar» brilla de oro; en «nuevos comienzos» se abre al amanecer y ella camina hacia la luz.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Ttra = f(9).t("transformar"), Tnue = f(9).t("nuevos"), Tcom = f(9).t("comienzos"), Tfin = f(10).inicio;
const xEn = (t) => mz(120, 420, su(tr(t, Tnue, Tfin)));
const cam = (t) => ({ x: mz(420, 500, su(tr(t, T0, Tfin))), y: 1270, z: mz(0.9, 1.05, su(tr(t, Tnue, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), oro = su(tr(t, Ttra - 0.1, Ttra + 0.5)), abre = su(tr(t, Tnue - 0.1, Tcom + 0.3)), anda = t > Tnue;
  pu.escenaPasillo(g, t, c, { abre: 0.9 * abre, luz: 0.4 + 0.6 * oro + abre, gente: [{ P: anda ? k.andando((t - Tnue) * 6) : k.postura("de pie", "mira arriba", oro * 0.5), x: xEn(t), vida: !anda, triste: 0.5 * (1 - oro) }], antes(g) {
    if (oro > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,205,110,${0.8 * oro})`; g.lineWidth = 14; g.shadowColor = "rgba(255,200,100,1)"; g.shadowBlur = 40; g.strokeRect(540 - 215 - 16, pu.SUELO - 860 - 16, 430 + 32, 860 + 16); g.restore(); }
  } });
  k.rayosLuz(g, t, 540 + (540 - c.x) * c.z, 960 + (pu.SUELO - 860 - c.y) * c.z, 0, 600 * c.z, 1100 * c.z, 0.7 * abre);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 + 0.2 * abre });
}
