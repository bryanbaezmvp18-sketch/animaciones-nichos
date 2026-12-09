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
// «Recuerda esto: que alguien haya traicionado tu confianza habla de sus decisiones,» Barrido: la amiga, sola y en sombra,
// frente a un cruce con dos letreros: eligió el camino oscuro.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "barrido";
const T0 = f(12).inicio, Tdec = f(12).t("decisiones"), Tfin = f(12).t("no");
export function dibuja(g, t) {
  p.oscuro(g, "#24202a", "#06060a");
  zoomEn(g, 540, 1300, mz(1.0, 1.25, su(tr(t, T0, Tfin))), () => {
    // los dos caminos
    g.fillStyle = "#4a3a30"; g.beginPath(); g.moveTo(420, 1900); g.lineTo(660, 1900); g.lineTo(560, 1500); g.lineTo(520, 1500); g.fill();
    g.fillStyle = "#3a2a30"; g.beginPath(); g.moveTo(520, 1500); g.lineTo(560, 1500); g.lineTo(200, 1100); g.lineTo(150, 1100); g.fill();
    g.fillStyle = "#6a5040"; g.beginPath(); g.moveTo(520, 1500); g.lineTo(560, 1500); g.lineTo(940, 1100); g.lineTo(880, 1100); g.fill();
    k.brillo(g, 910, 1100, 300, "255,214,150", 0.5);
    // el letrero
    g.fillStyle = "#4a2e1e"; g.fillRect(530, 1180, 18, 340);
    g.fillStyle = "#efe6d6"; g.save(); g.translate(540, 1220); g.rotate(-0.15); g.fillRect(-230, -30, 210, 60); g.restore(); g.save(); g.translate(540, 1300); g.rotate(0.15); g.fillRect(20, -30, 210, 60); g.restore();
    g.fillStyle = "#3a2a20"; g.font = "800 40px Figtree"; g.textAlign = "center"; g.save(); g.translate(415, 1235); g.rotate(-0.15); g.fillText("FALLAR", 0, 14); g.restore(); g.save(); g.translate(665, 1285); g.rotate(0.15); g.fillText("CUIDAR", 0, 14); g.restore();
    const va = su(tr(t, Tdec - 0.4, Tfin + 0.3));
    p.amiga(g, t, mz(470, 330, va), mz(1760, 1600, va), mz(0.9, 0.7, va), { cara: { enojo: 0.3 }, giro: -0.7, semilla: 3 });
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
