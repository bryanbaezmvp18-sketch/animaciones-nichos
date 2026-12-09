import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const nube = (g, t, x, y, s, al, llueve = 1) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.strokeStyle = "rgba(150,190,230,0.8)"; g.lineWidth = 4; for (let i = 0; i < 14; i++) { const xx = x + (((i * 53) % 260) - 130) * s, yy = y + 40 * s + ((t * 700 + i * 97) % (360 * s)); if (llueve > 0) { g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx - 6, yy + 26); g.stroke(); } } g.fillStyle = "#9aa4b4"; [[-90, 10, 70], [-20, -20, 90], [70, 5, 75], [0, 25, 80]].forEach(([dx, dy, r]) => { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill(); }); g.restore(); };
const piedras = (g, x, y, s, al = 1) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «En el nombre de Jesús, amén.» Zoom a la iglesia al amanecer: ella, su esposo, su hija y su mamá oran juntos; «AMÉN»
// en letras de luz.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "zoom";
const T0 = f(13).inicio, Tam = f(13).t("amen"), Tfin = T0 + 3;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.12, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "iglesia-amanecer", t, T0, Tfin, {});
    k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.5);
    [[p.MAMI, 170, 5], [p.ELLA, 410, 17], [p.EL, 680, 2], [p.HIJA, 910, 19]].forEach(([P, x, s]) => Q(g, t, P, x, 1880, P === p.HIJA ? 0.75 : 0.9, { cara: "ora", pose: "orando", luz: 0.6, giro: (540 - x) / 1100, semilla: s }));
  });
  k.palabraAnimada(g, "AMÉN", 540, 800, t, Tam - 0.05, { tam: 190 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
