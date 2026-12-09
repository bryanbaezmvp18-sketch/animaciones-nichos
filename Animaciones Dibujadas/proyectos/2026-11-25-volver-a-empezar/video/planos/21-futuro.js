import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «…eres la persona que todavía puede levantarse y construir un nuevo futuro con la ayuda de Dios. Amén.» Barrido al
// amanecer: la casa se reconstruye detrás de ella, una mano de luz ayuda; abre los brazos feliz. «AMÉN».
export const desde = (vv) => vv.frase(12).t("persona") - 0.32;
export const entrada = "barrido";
const T0 = f(12).t("persona") - 0.32, Tcon = f(12).t("construir"), Tdio = f(12).t("dios"), Tamen = f(13).inicio, FIN = v.duracion;
export function dibuja(g, t) {
  const u = tr(t, Tcon - 0.4, Tdio + 0.2), fe = su(tr(t, Tdio - 0.3, Tdio + 0.4));
  zoomEn(g, 540, 1300, mz(1.0, 0.92, su(tr(t, T0, FIN))), () => {
    p.ruinas(g, t, u, { cielo: 0.4 + 0.6 * su(tr(t, T0, Tcon)) });
    m.manoLuz(g, 760, 1200, 1.3, -0.4, su(tr(t, Tcon - 0.6, Tcon)) * (1 - su(tr(t, Tamen, FIN))));
    k.figura(g, 300, 1810, { ...p.ELLA, cara: k.expresion("esperanza", "feliz", fe), pose: k.poseFrente("manos al pecho", "brazos abiertos", fe), giro: 0.2, t, esc: 0.85, luz: 1, semilla: 21 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
