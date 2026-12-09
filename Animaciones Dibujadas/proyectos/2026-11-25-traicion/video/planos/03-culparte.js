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
// «…es que después comienzas a culparte por haber confiado.» Barrido al espejo: su reflejo la señala, enojado; ella llora.
export const desde = (vv) => vv.frase(2).t("despues");
export const entrada = "barrido";
const T0 = f(2).t("despues"), Tcul = f(2).t("culparte"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  const sen = su(tr(t, Tcul - 0.3, Tcul + 0.2));
  zoomEn(g, 540, 1000, mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tcul, 0.04), () => {
    p.espejo(g, t, 540, 960, 600, 840, (g) => {
      p.ella(g, t, 540, 900, 1.7, { cara: k.expresion("triste", { enojo: 0.9, sonrisa: -0.5 }, sen), pose: k.poseFrente("abajo", { izq: [-122, 272], der: [30, -40] }, sen), semilla: 5 });
      g.fillStyle = "rgba(60,40,60,0.25)"; g.fillRect(0, 0, 1080, 1920);
    });
  });
  // ella, de espaldas, en primer plano abajo (su silueta)
  g.fillStyle = "#1a0f10"; g.beginPath(); g.ellipse(540, 1980, 420, 260, 0, Math.PI, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(540, 1660, 120, 150, 0, 0, Math.PI * 2); g.fill();
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
