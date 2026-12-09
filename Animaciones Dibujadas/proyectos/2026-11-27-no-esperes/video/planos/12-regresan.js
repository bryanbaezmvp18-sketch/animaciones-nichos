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
// «…hasta que un día descubrimos que no todas las oportunidades regresan.» Barrido: llega a casa de su mamá con flores y
// toca; la puerta sigue cerrada y caen hojas secas.
export const desde = (vv) => vv.frase(5).t("hasta");
export const entrada = "barrido";
const T0 = f(5).t("hasta"), Tdes = f(5).t("descubrimos"), Treg = f(5).t("regresan"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  zoomEn(g, 540, 1300, mz(1.0, 1.12, su(tr(t, T0, Tfin))), () => {
    g.fillStyle = "#3a2a2e"; g.fillRect(560, 700, 520, 1100);
    pu.puerta(g, 800, 1780, 300, 760, { abre: 0, luz: 0, t });
    const toc = Math.max(0, Math.sin((t - T0) * 9)) * su(tr(t, T0 + 0.3, Tdes)) * (1 - su(tr(t, Tdes, Tdes + 0.3)));
    p.quien(g, t, p.ELLA, 400, 1800, 1.1, { cara: k.expresion("esperanza", "llora", su(tr(t, Tdes, Treg))), pose: k.poseFrente({ izq: [-50, 150], der: [190 + 20 * toc, -20] }, "manos al pecho", su(tr(t, Tdes, Treg))), giro: 0.5, semilla: 2 });
    const az = k.azar(31); for (let i = 0; i < 10; i++) { const x = (az() * 1200 + t * 40) % 1100, y = ((az() * 1900 + t * (90 + az() * 60)) % 1900); g.save(); g.translate(x, y); g.rotate(t * 2 + i); g.fillStyle = "#a0602a"; g.beginPath(); g.ellipse(0, 0, 18, 9, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
