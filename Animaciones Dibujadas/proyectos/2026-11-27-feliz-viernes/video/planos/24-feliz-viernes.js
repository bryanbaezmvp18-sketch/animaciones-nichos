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
// «¡Feliz viernes! Que Dios te bendiga a ti y a tu familia. Amén.» Zoom: ella, su esposo y su hija saludan felices, con
// confeti; «¡FELIZ VIERNES!» y luego «AMÉN».
export const desde = (vv) => vv.frase(15).inicio;
export const entrada = "zoom";
const T0 = f(15).inicio, Tfam = f(15).t("familia"), Tamen = f(15).t("amen"), FIN = v.duracion;
export function dibuja(g, t) {
  calido(g);
  k.rayosLuz(g, t, 540, -200, 0, 800, 1700, 0.5);
  zoomEn(g, 540, 1300, mz(1.1, 1.0, su(tr(t, T0, FIN))), () => {
    const sal = (o) => k.poseFrente("abajo", "saluda", 0.6 + 0.4 * Math.sin(t * 8 + o));
    k.figura(g, 780, 1800, { ...p.ESPOSO, cara: "ríe", pose: sal(1), giro: -0.3, t, esc: 1.1, semilla: 18 });
    k.figura(g, 320, 1800, { ...p.ELLA, cara: "ríe", habla: su(tr(t, T0, Tfam)) * 0.7, pose: sal(0), giro: 0.3, t, esc: 1.1, luz: 1, semilla: 2 });
    k.figura(g, 560, 1830, { ...p.HIJA, cara: "ríe", pose: "brazos abiertos", t, esc: 0.95, semilla: 3 });
  });
  p.confeti(g, t, 0, 0, 1080, 1920, su(tr(t, T0, T0 + 0.3)), T0);
  k.palabraAnimada(g, "¡FELIZ VIERNES!", 540, 660, t, T0 + 0.05, { tam: 110, sale: Tamen - 0.4 });
  k.palabraAnimada(g, "AMÉN", 540, 660, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
