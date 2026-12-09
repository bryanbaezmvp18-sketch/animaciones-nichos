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
// «Tú conoces las noches en las que he llorado en silencio» Barrido al primer plano: de noche, llora en silencio; llueve en
// la ventana.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "barrido";
const T0 = f(3).inicio, Tfin = f(3).t("y");
export function dibuja(g, t) {
  p.camaNoche(g, t, 0.3); g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.beginPath(); g.rect(620, 520, 340, 440); g.clip(); p.lluvia(g, t, 1); g.restore();
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.elCara(g, t, 480, 960, 2.3, { cara: "llora", pose: k.poseFrente("abajo", "seca lágrima", su(tr(t, T0 + 1.0, Tfin))), giro: 0.2, semilla: 6 }));
  g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(120,140,200,0.3)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
