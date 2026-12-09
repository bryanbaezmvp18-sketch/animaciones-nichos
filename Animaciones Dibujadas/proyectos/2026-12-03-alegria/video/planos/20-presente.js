import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «…ni los recuerdos dolorosos me impidan disfrutar del presente.» Barrido: fotos grises del pasado se deshacen en polvo y él
// da un paso hacia la ventana llena de sol.
export const desde = (vv) => vv.frase(8).t("ni");
export const entrada = "barrido";
const T0 = f(8).t("ni"), Tpre = f(8).t("presente"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  const u = su(tr(t, T0 + 0.6, Tpre));
  k.rayosLuz(g, t, 760, 300, 0, 700, 1500, 0.6 * u);
  [["hospital-pasillo", 220, 900, -0.15], ["calle-noche-lluvia", 260, 1300, 0.1]].forEach(([n, x, y, r], i) => p.foto(g, t, x - u * 60, y, 0.9, n, r, 1 - su(tr(t, T0 + 0.4 + i * 0.3, Tpre - 0.3 + i * 0.3)), { gris: 1 }));
  const az = k.azar(5); for (let i = 0; i < 30; i++) { const v_ = tr(t, T0 + 0.5 + az() * 0.8, Tpre + az() * 0.5); if (v_ <= 0 || v_ >= 1) continue; k.brillo(g, 240 + (az() - 0.5) * 240 - v_ * 200, 1100 + (az() - 0.5) * 500 - v_ * 300, 10, "200,200,210", Math.sin(Math.PI * v_)); }
  p.el(g, t, mz(560, 700, u), 1830, 1.0, { cara: k.expresion("triste", "sonrie", u), pose: "abajo", giro: -0.5, paso: (t - T0) * 3 * (1 - u), luz: u, semilla: 22 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
