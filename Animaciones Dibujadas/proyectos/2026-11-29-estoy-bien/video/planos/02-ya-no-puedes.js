import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const noche = (g) => p.oscuro(g, "#1c1a2a", "#05050a");
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…cuando por dentro sientes que ya no puedes más?» Destello: la máscara se agrieta y cae; detrás, su cara cansada, con
// lágrimas.
export const desde = (vv) => vv.frase(1).t("cuando");
export const entrada = "destello";
const T0 = f(1).t("cuando"), Tden = f(1).t("dentro"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  const rompe = tr(t, Tden - 0.2, Tden + 0.9);
  zoomEn(g, 540, 1000, mz(1.1, 1.18, su(tr(t, T0, Tfin))), () => {
    const s = p.elCara(g, t, 540, 960, 2.3, { cara: k.expresion("cansada", "llora", su(rompe)), pose: k.poseFrente({ izq: [-60, -100], der: [60, -100] }, "abajo", su(tr(rompe, 0.3, 1))), semilla: 2 });
    p.mascaraRota(g, t, s.cabeza[0], s.cabeza[1] + 10 + su(tr(rompe, 0.3, 1)) * 500, 2.0, rompe);
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
