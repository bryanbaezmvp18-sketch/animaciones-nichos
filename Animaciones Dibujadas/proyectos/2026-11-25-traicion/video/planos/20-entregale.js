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
// «Entrégale a Dios ese dolor y permite que tu corazón sane.» Destello: arrodillada, eleva su corazón roto hacia unas manos
// de luz; en «sane» el corazón se cura con oro.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "destello";
const T0 = f(13).inicio, Tdol = f(13).t("dolor"), Tsan = f(13).t("sane"), Tfin = f(14).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c18", "#08060a");
  k.rayosLuz(g, t, 540, -200, 0, 600, 1500, 0.7);
  const sube = su(tr(t, T0, Tdol + 0.3)), sana = su(tr(t, Tsan - 0.4, Tsan + 0.3));
  zoomEn(g, 540, 1200, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    k.figura(g, 540, 1800, { ...p.ELLA, postura: "arrodillada", cara: k.expresion("llora", "paz", sana), pose: k.poseFrente("manos al pecho", "manos al cielo", sube), t, esc: 1.2, luz: 0.5 + 0.5 * sana, semilla: 13 });
    m.manoLuz(g, 400, 760, 1.0, 2.6, sube); m.manoLuz(g, 680, 760, 1.0, -2.6, sube);
    p.corazon(g, t, 540, mz(1300, 860, sube), 90 + 20 * sana, { grietas: 1, oro: sana, brillo: 0.4 + 0.6 * sana });
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
