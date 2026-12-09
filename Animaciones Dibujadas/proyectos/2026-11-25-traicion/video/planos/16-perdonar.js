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
// «Porque perdonar no significa olvidar lo aprendido,» Destello: abre las manos y suelta una paloma de luz (el perdón); en
// «aprendido» aprieta su cuaderno contra el pecho.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "destello";
const T0 = f(11).inicio, Tper = f(11).t("perdonar"), Tapr = f(11).t("aprendido"), Tfin = f(11).t("ni");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a30", "#0e0a0c");
  k.luzCalida(g, 540, 700, 900, 0.6);
  zoomEn(g, 540, 1200, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const abre = su(tr(t, Tper, Tper + 0.4)), guarda = su(tr(t, Tapr - 0.4, Tapr + 0.1));
    const s = p.ella(g, t, 540, 960, 1.7, { cara: k.expresion("ora", "paz", abre), pose: k.poseFrente(k.poseFrente("orando", "brazos abiertos", abre), "manos al pecho", guarda), luz: abre, semilla: 11 });
    const vu = tr(t, Tper, Tfin + 0.3);
    p.paloma(g, t, mz(540, 760, su(vu)), mz(1180, 420, su(vu)), 1.1, abre * (1 - su(tr(vu, 0.8, 1))));
    if (guarda > 0) { g.save(); g.globalAlpha = guarda; p.cuaderno(g, t, s.pecho[0], s.pecho[1] + 40, 0.6, 1); g.restore(); }
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
