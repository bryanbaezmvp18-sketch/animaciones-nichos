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
// «Porque estoy cansado… pero contigo no quiero rendirme. Amén.» Zoom al amanecer: de pie, con la mano de luz en el hombro;
// cansado, pero sonríe con esperanza. «AMÉN».
export const desde = (vv) => vv.frase(14).inicio;
export const entrada = "zoom";
const T0 = f(14).inicio, Tcon = f(14).t("contigo"), Tamen = f(15).inicio, FIN = v.duracion;
export function dibuja(g, t) {
  const c = { x: 540, y: mz(1260, 1300, su(tr(t, T0, FIN))), z: mz(1.25, 1.1, su(tr(t, T0, FIN))) };
  const u = su(tr(t, Tcon - 0.3, Tcon + 0.4));
  p.amanecer(g, t, c, 0.6 + 0.4 * u);
  p.conCam(g, c, (g) => {
    const s = p.el(g, t, 540, 1730, 1.1, { cara: k.expresion("cansada", "esperanza", u), pose: k.poseFrente("abajo", "manos al pecho", u), luz: 1, semilla: 21 });
    m.manoLuz(g, s.hombros[1][0] + 30, s.hombros[1][1] - 50, 0.7, 2.6, u);
  });
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
