import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «Señor, hoy te pido» Fundido: unas manos juntas en oración junto a una vela, de noche: alguien ora por ella.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "fundido";
const T0 = f(7).inicio, Tfin = f(7).t("abraces");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2030", "#0a0810");
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    k.luzCalida(g, 720, 1250, 700, 0.8);
    m.vela(g, t, 800, 1500, 1.6, 1, 1);
    Q(g, t, p.AMIGA, 460, 1840, 1.1, { postura: "arrodillada", cara: "ora", pose: "orando", giro: 0.3, luz: 0.5, semilla: 32 });
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
