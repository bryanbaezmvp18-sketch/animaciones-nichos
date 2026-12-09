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
const noche = (g) => { p.oscuro(g, "#1c1a2a", "#05050a"); };
const luzArriba = (g, t, a) => { k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * a); k.luzCalida(g, 540, 600, 900, 0.8 * a); };
// «…ayúdame a dar un paso más.» Barrido: delante de él aparece un escalón de luz; en «paso» lo pisa y echa a andar.
export const desde = (vv) => vv.frase(13).t("ayudame");
export const entrada = "barrido";
const T0 = f(13).t("ayudame"), Tpas = f(13).t("paso"), Tfin = f(14).inicio;
const X = 140;
const xEn = (t) => X + 260 * su(tr(t, Tpas, Tfin + 0.3));
export function dibuja(g, t) {
  const x = xEn(t), c = { x: x + 80, y: pu.yCamino(x) - 280, z: mz(1.2, 1.1, su(tr(t, T0, Tfin))) };
  pu.camino(g, t, c, mz(0.5, 1, su(tr(t, T0, Tfin))), (g) => {
    const P = t > Tpas ? k.andando((t - Tpas) * 6.5 + 1.2) : k.postura("de pie", null, 0, { torso: 0.1, musloA: 0.5 * su(tr(t, T0, Tpas)), rodillaA: -0.6 * su(tr(t, T0, Tpas)) });
    k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t });
    const luz = su(tr(t, T0, Tpas)), ex = X + 200;
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${0.7 * luz})`; g.beginPath(); g.ellipse(ex, pu.yCamino(ex) - 6, 90, 16, -0.07, 0, Math.PI * 2); g.fill(); g.restore(); k.brillo(g, ex, pu.yCamino(ex) - 6, 200, "255,214,150", luz);
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
