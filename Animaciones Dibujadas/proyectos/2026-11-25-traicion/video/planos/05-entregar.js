import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «…cómo pudiste entregar tanto a alguien que terminó lastimándote.» Barrido: le entrega su corazón de luz a la amiga; la
// amiga lo deja caer y en «lastimándote» se parte en el suelo.
export const desde = (vv) => vv.frase(3).t("pudiste") - 0.14;
export const entrada = "barrido";
const T0 = f(3).t("pudiste") - 0.14, Tent = f(3).t("entregar"), Tter = f(3).t("termino"), Tlas = f(3).t("lastimandote"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c20", "#080506");
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const da = su(tr(t, Tent - 0.2, Tent + 0.5)), cae = tr(t, Tter, Tlas + 0.1);
    p.amiga(g, t, 760, 1800, 1.2, { cara: k.expresion("sonrie", { enojo: 0.4 }, su(tr(t, Tter - 0.3, Tter))), pose: k.poseFrente("abajo", "sostiene", da * (1 - su(cae))), giro: -0.4, semilla: 3 });
    const s = p.ellaPie(g, t, 330, 1800, 1.2, { cara: k.expresion("sonrie", "llora", su(tr(t, Tlas - 0.2, Tlas + 0.4))), pose: k.poseFrente("manos al pecho", "mano extendida", da), giro: 0.45, semilla: 2 });
    const x = mz(s.manoDer[0], 640, da), y0 = mz(s.pecho[1], 1280, da), y = mz(y0, 1770, cae * cae);
    p.corazonLuz(g, x, y, 60, { grieta: su(tr(t, Tlas, Tlas + 0.4)), oscuro: su(tr(t, Tlas, Tfin)) });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
