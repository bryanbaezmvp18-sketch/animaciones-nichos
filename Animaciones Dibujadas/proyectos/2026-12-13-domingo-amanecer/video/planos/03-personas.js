import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
const SOL = (g, x, y, r, al = 1) => { k.brillo(g, x, y, r * 4, "255,214,150", 0.8 * al); const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,250,225,${al})`); gr.addColorStop(1, `rgba(255,190,90,${0.9 * al})`); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
const ROTULO = (g, txt, x, y, tam, al, col = "#fff4dc") => { if (al <= 0) return; g.save(); g.globalAlpha *= al; g.font = `900 ${tam}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "rgba(255,190,90,0.9)"; g.shadowBlur = 40; g.fillStyle = col; const e = 0.85 + 0.15 * al; g.translate(x, y); g.scale(e, e); g.fillText(txt, 0, 0); g.restore(); };
const ELLA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#d07a5a", chaqueta2: "#9a5038", claro: "#f2a888", pelo: "#2a1a12" } };
const EL = { tipo: "hombre", ropa: { chaqueta: "#4a6a8a", chaqueta2: "#30485e", claro: "#7a9ab8" } };
// «…por cada persona que está escuchando esta oración.» Zoom: una fila de personas distintas, de frente; a cada una se le enciende una lucecita en el pecho y suben corazones.
export const desde = (vv) => vv.frase(1).t("por");
export const entrada = "zoom";
const T0 = f(1).t("por"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-dia", t, T0, Tfin, { z0: 1.1, z1: 1.04, oscuro: 0.25 });
  const gente = [["abuela", 160, 0.8], ["hombre", 360, 0.95], ["nina", 540, 0.7], ["mujer", 720, 0.95], ["abuelo", 920, 0.8]];
  const w = tr(t, f(1).t("persona") - 0.3, f(1).t("oracion") + 0.2);
  gente.forEach(([tipo, x, e], i) => {
    const a = ap(w, i * 0.12, i * 0.12 + 0.3);
    const s = k.figura(g, x, 1720, { tipo, t, esc: e, cara: a > 0.5 ? "paz" : "neutra", pose: a > 0.5 ? "mano al pecho" : "abajo", semilla: i + 2 });
    k.brillo(g, x, 1720 - 330 * e, 120 * a, "255,220,150", 0.9 * a);
  });
  p.corazonesSuben(g, t, 540, 1300, tr(t, f(1).t("escuchando"), Tfin + 0.8));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
