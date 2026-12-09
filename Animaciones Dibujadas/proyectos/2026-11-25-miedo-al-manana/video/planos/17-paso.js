import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…y da un paso a la vez.» Barrido al camino al amanecer: en «paso» pisa un escalón de luz y empieza a caminar.
export const desde = (vv) => vv.frase(9).t("da");
export const entrada = "barrido";
const T0 = f(9).t("da"), Tpas = f(9).t("paso"), Tfin = f(10).inicio;
const X = 140;
const xEn = (t) => X + 300 * su(tr(t, Tpas, Tfin + 0.3));
export function dibuja(g, t) {
  const x = xEn(t), c = { x: x + 80, y: pu.yCamino(x) - 280, z: mz(1.25, 1.1, su(tr(t, T0, Tfin))) };
  pu.camino(g, t, c, 1, (g) => {
    const P = t > Tpas ? k.andando((t - Tpas) * 6.5 + 1.2) : k.postura("de pie", null, 0, { musloA: 0.5 * su(tr(t, T0, Tpas)), rodillaA: -0.6 * su(tr(t, T0, Tpas)) });
    k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t });
    for (let i = 0; i < 3; i++) { const ex = X + 110 + i * 120, luz = su(tr(t, Tpas - 0.3 + i * 0.3, Tpas + i * 0.3)); if (luz <= 0) continue; g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${0.7 * luz})`; g.beginPath(); g.ellipse(ex, pu.yCamino(ex) - 6, 60, 12, -0.07, 0, Math.PI * 2); g.fill(); g.restore(); k.brillo(g, ex, pu.yCamino(ex) - 6, 150, "255,214,150", luz); }
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
