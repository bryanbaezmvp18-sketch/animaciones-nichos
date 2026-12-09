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
// «…pero no tiene por qué quitarte la capacidad de volver a confiar. Amén.» Barrido al amanecer: una nueva amiga le tiende
// la mano; ella la toma sonriendo. «AMÉN».
export const desde = (vv) => vv.frase(14).t("pero");
export const entrada = "barrido";
const T0 = f(14).t("pero"), Tvol = f(14).t("volver"), Tcon = f(14).t("confiar"), Tamen = f(15).inicio, FIN = v.duracion;
export function dibuja(g, t) {
  const c = { x: 540, y: mz(1260, 1300, su(tr(t, T0, FIN))), z: mz(1.2, 1.08, su(tr(t, T0, FIN))) };
  p.amanecer(g, t, c, 0.8);
  const toma = su(tr(t, Tvol - 0.3, Tcon + 0.2));
  p.conCam(g, c, (g) => {
    k.figura(g, 760, 1730, { tipo: "mujer", pelo: "coletas", ropa: { chaqueta: "#e0a040", chaqueta2: "#a0702a", claro: "#f2c878", pelo: "#2a1a12" }, cara: "sonrie", pose: "mano extendida", giro: -0.5, t, esc: 1.05, semilla: 4 });
    k.figura(g, 340, 1730, { ...p.ELLA, cara: k.expresion("esperanza", "feliz", toma), pose: k.poseFrente("manos al pecho", "mano extendida", toma), giro: 0.5, t, esc: 1.05, luz: 1, semilla: 13 });
    k.brillo(g, 550, 1330, 220, "255,214,150", toma);
  });
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
