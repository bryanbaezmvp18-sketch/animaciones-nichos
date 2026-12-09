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
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…que olvidamos lo más importante:» Barrido: sigue con el celular sin levantar la vista; detrás, su hija le enseña un
// dibujo y le tira de la manga, y ella no la ve.
export const desde = (vv) => vv.frase(3).t("que");
export const entrada = "barrido";
const T0 = f(3).t("que"), Tolv = f(3).t("olvidamos"), Tfin = f(3).t("personas") - 0.1;
export function dibuja(g, t) {
  const c = { x: 540, y: 1180, z: mz(1.0, 1.08, su(tr(t, T0, Tfin))) };
  p.salaDia(g, t, c, 0.6);
  p.conCam(g, c, (g) => {
    const sh = k.figura(g, 790, 1700, { ...p.HIJA, cara: k.expresion("sonrie", "triste", su(tr(t, Tolv, Tfin))), pose: k.poseFrente("sostiene", "abajo", su(tr(t, Tolv + 0.3, Tfin))), giro: -0.4, t, esc: 0.95, semilla: 8 });
    const u = 1 - su(tr(t, Tolv + 0.3, Tfin)); if (u > 0) { g.save(); g.globalAlpha = u; g.translate(medio(sh)[0], medio(sh)[1] - 60); g.rotate(-0.1); g.fillStyle = "#fff"; g.fillRect(-70, -50, 140, 100); g.fillStyle = "#C9372C"; g.beginPath(); g.moveTo(-20, 20); g.bezierCurveTo(-60, -10, -30, -40, -5, -15); g.bezierCurveTo(20, -40, 50, -10, -5, 30); g.fill(); g.restore(); }
    const s = k.figura(g, 340, 1680, { ...p.ELLA, cara: "cansada", pose: CEL, giro: 0.15, t, esc: 1.05, semilla: 2 });
    p.celularPeq(g, medio(s)[0], medio(s)[1] - 40, 0.9);
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5, bokeh: 0.3 });
}
