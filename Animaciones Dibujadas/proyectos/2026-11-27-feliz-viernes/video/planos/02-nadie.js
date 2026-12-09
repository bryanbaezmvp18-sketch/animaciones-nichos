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
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Y aunque nadie te lo haya dicho esta semana… quiero decirte algo:» Barrido: llega a casa de noche, cansada, con su
// bolso; nadie la recibe.
export const desde = (vv) => vv.frase(1).t("y");
export const entrada = "barrido";
const T0 = f(1).t("y"), Tnad = f(1).t("nadie"), Tqui = f(1).t("quiero"), Tfin = f(1).t("estoy");
export function dibuja(g, t) {
  p.oscuro(g, "#1c1a2a", "#06060c");
  zoomEn(g, 540, 1300, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => {
    pu.puerta(g, 760, 1780, 320, 800, { abre: 0.7, luz: 0.3, t });
    const s = k.figura(g, mz(220, 420, su(tr(t, T0, Tnad + 0.5))), 1800, { ...p.ELLA, cara: k.expresion("cansada", "sorpresa", su(tr(t, Tqui - 0.2, Tqui + 0.3))), pose: { izq: [-140, 250], der: [122, 272] }, giro: 0.4, t, esc: 1.15, semilla: 2 });
    g.fillStyle = "#4a2a1a"; k.redondo(g, s.manoIzq[0] - 50, s.manoIzq[1] - 10, 100, 120, 16); g.fill();
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
