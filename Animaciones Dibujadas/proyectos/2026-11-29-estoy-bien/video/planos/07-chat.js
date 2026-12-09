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
// «…y esas batallas que enfrento sin decirle nada a nadie.» Barrido al celular: su mamá le pregunta «¿Cómo estás?»; él
// escribe «Bien, todo bien»… y una lágrima cae sobre la pantalla.
export const desde = (vv) => vv.frase(4).t("y");
export const entrada = "barrido";
const T0 = f(4).t("y"), Tnad = f(4).t("nadie"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1a1626", "#06060a");
  zoomEn(g, 540, 1100, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    p.chat(g, t, 540, 1150, 1.25, tr(t, T0, Tnad + 0.3));
    const u = tr(t, Tnad - 0.2, Tnad + 0.5); if (u > 0) { const y = mz(500, 1180, su(u)); g.fillStyle = "rgba(210,235,255,0.85)"; g.beginPath(); g.moveTo(620, y - 26); g.quadraticCurveTo(636, y, 620, y + 12); g.quadraticCurveTo(604, y, 620, y - 26); g.fill(); if (u >= 1) { g.fillStyle = "rgba(210,235,255,0.4)"; g.beginPath(); g.ellipse(620, 1186, 30, 12, 0, 0, Math.PI * 2); g.fill(); } }
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
