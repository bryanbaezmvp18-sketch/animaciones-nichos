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
// «Hay días en los que siento que mis esfuerzos no dan frutos,» Barrido: riega un árbol seco, sin hojas ni frutos.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tfin = f(6).t("problemas") - 0.64;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3a2a", "#1a120a");
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#3a2818"; g.fillRect(0, 1720, 1080, 200);
    p.arbol(g, t, 720, 1720, 1.0, 0, 1);
    const s = p.el(g, t, 330, 1760, 1.05, { cara: "cansada", pose: { izq: [-122, 272], der: [200, 120] }, giro: 0.45, semilla: 8 });
    g.save(); g.translate(s.manoDer[0] + 30, s.manoDer[1]); g.rotate(0.5); g.fillStyle = "#5a7a8a"; k.redondo(g, -40, -40, 90, 80, 12); g.fill(); g.fillRect(40, -30, 70, 14); g.restore();
    g.strokeStyle = "rgba(160,200,255,0.6)"; g.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = ((t * 600 + i * 50) % 300); g.beginPath(); g.moveTo(s.manoDer[0] + 130, s.manoDer[1] + 20 + yy); g.lineTo(s.manoDer[0] + 134, s.manoDer[1] + 40 + yy); g.stroke(); }
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
