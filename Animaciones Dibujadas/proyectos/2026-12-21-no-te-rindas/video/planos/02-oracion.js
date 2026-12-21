import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as al from "../alegria.js";
import * as vo from "../volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const piedras = (g, x, y, s, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «Tal vez esta oración llegó a ti justo cuando más la necesitabas.» Barrido a la sala al atardecer: ella, sentada en el
// sofá, mira su celular; de la pantalla sale una luz que vuela hasta su pecho y enciende un corazón; su cara pasa de
// cansada a esperanza mientras la cámara se acerca.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tll = f(3).t("llego"), Tne = f(3).t("necesitabas"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  const z = mz(1.0, 1.25, su(tr(t, T0, Tfin)));
  p.zoomEn(g, 540, 1250, z, () => {
    p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
    const u = su(tr(t, Tll, Tne + 0.3)), w2 = su(tr(t, Tne - 0.1, Tne + 0.5));
    const s = ella(g, t, 540, 1830, 1.15, { postura: "sentada", cara: k.expresion("cansada", "esperanza", w2), pose: "sostiene", giro: 0.15, luz: w2 * 0.5 });
    const [hx, hy] = p.medio ? p.medio(s) : [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
    // el celular encendido en sus manos
    g.save(); g.translate(hx, hy - 30); g.rotate(-0.1);
    g.fillStyle = "#14121a"; k.redondo(g, -48, -86, 96, 172, 16); g.fill();
    const sg = g.createLinearGradient(0, -78, 0, 78); sg.addColorStop(0, "#ffe7b8"); sg.addColorStop(1, "#ffb86a"); g.fillStyle = sg; k.redondo(g, -40, -78, 80, 156, 10); g.fill();
    g.fillStyle = "rgba(120,70,30,0.55)"; for (let i = 0; i < 5; i++) g.fillRect(-28, -56 + i * 22, 56 - (i % 2) * 14, 7);
    g.restore();
    k.brillo(g, hx, hy - 30, 260, "255,214,150", 0.5);
    // la luz que viaja hasta su pecho
    if (u > 0 && u < 1) { const x = mz(hx, s.pecho[0], u), y = mz(hy - 60, s.pecho[1], u) - Math.sin(u * Math.PI) * 160; k.brillo(g, x, y, 120, "255,230,170", 0.9); }
    p.corazonLuz(g, s.pecho[0], s.pecho[1], 46, { al: w2 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
