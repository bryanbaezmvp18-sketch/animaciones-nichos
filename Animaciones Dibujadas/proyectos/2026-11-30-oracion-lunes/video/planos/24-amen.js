import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const manana = (g) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#f6c890"); bg.addColorStop(1, "#7a4a30"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); k.luzCalida(g, 540, 800, 1000, 0.7); };
const ESPOSO = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSO, ...o, t, esc });
const HIJA = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «En el nombre de Jesús, amén.» Zoom al amanecer: la familia saluda feliz. «AMÉN».
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "zoom";
const T0 = f(13).inicio, Tamen = f(13).t("amen"), FIN = v.duracion;
export function dibuja(g, t) {
  const c = { x: 540, y: 1280, z: mz(1.15, 1.05, su(tr(t, T0, FIN))) };
  p.amanecer(g, t, c, 0.9);
  p.conCam(g, c, (g) => {
    const sal = (o) => k.poseFrente("abajo", "saluda", 0.6 + 0.4 * Math.sin(t * 8 + o));
    ESPOSO(g, t, 760, 1730, 1.05, { cara: "ríe", pose: sal(1), giro: -0.3, luz: 1, semilla: 3 });
    k.figura(g, 320, 1730, { ...p.ELLA, cara: "ríe", pose: sal(0), giro: 0.3, t, esc: 1.05, luz: 1, semilla: 2 });
    HIJA(g, t, 540, 1760, 0.9, { cara: "ríe", pose: "brazos abiertos", luz: 1, semilla: 4 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
