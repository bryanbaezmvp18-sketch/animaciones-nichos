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
// «Descansa, sonríe y recupera tus fuerzas.» Barrido: sentada en el sofá con una taza, cierra los ojos; en «sonríe»
// sonríe; a su lado una pila se recarga.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "barrido";
const T0 = f(13).inicio, Tson = f(13).t("sonrie"), Trec = f(13).t("recupera"), Tfin = f(14).inicio;
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1250, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#6a3830"; k.redondo(g, 120, 1300, 840, 260, 50); g.fill(); g.fillStyle = "#5a2c24"; k.redondo(g, 120, 1050, 840, 300, 50); g.fill();
    const s = p.ella(g, t, 520, 1000, 1.25, { postura: "sentada", silla: false, cara: k.expresion("paz", "feliz", su(tr(t, Tson - 0.2, Tson + 0.3))), pose: { izq: [-50, 170], der: [50, 170] }, semilla: 16 });
    g.fillStyle = "#efe6d6"; g.fillRect(medio(s)[0] - 30, medio(s)[1] - 80, 60, 70); g.strokeStyle = "#efe6d6"; g.lineWidth = 8; g.beginPath(); g.arc(medio(s)[0] + 36, medio(s)[1] - 45, 18, -1.2, 1.2); g.stroke();
    for (let i = 0; i < 3; i++) { g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 5; g.beginPath(); g.moveTo(medio(s)[0] - 14 + i * 14, medio(s)[1] - 90); g.quadraticCurveTo(medio(s)[0] - 30 + i * 14, medio(s)[1] - 130 - 10 * Math.sin(t * 3 + i), medio(s)[0] - 10 + i * 14, medio(s)[1] - 170); g.stroke(); }
    p.bateria(g, t, 900, 900, 1.2, mz(0.15, 1, su(tr(t, Trec - 0.3, Tfin))));
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
