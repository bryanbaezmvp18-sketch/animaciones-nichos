import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «Confía en Dios, sigue trabajando y ten paciencia.» Barrido a su mesa: trabaja escribiendo con la lámpara encendida; la
// plantita de la maceta crece y en «paciencia» florece.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Ttra = f(10).t("trabajando"), Tpac = f(10).t("paciencia"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c14", "#0a0605");
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    k.luzCalida(g, 820, 1180, 700, 0.9);
    const esc = Math.sin(t * 9) * 0.04 * su(tr(t, Ttra - 0.2, Ttra + 0.2));
    p.ella(g, t, 480, 1030, 1.3, { postura: "sentada", silla: false, cara: k.expresion("ora", "esperanza", su(tr(t, T0, T0 + 0.6))), pose: { izq: [-60, 200], der: [60 + esc * 600, 200] }, semilla: 12 });
    g.fillStyle = "#4a2e1e"; g.fillRect(-100, 1400, 1280, 40); g.fillStyle = "#2a1a10"; g.fillRect(-100, 1440, 1280, 600);
    g.fillStyle = "#efe6d6"; g.save(); g.translate(500, 1395); g.rotate(-0.05); g.fillRect(-150, -18, 300, 18); g.restore();
    g.fillStyle = "#2a1c14"; g.fillRect(830, 1180, 14, 220); g.fillStyle = "#e8c48a"; g.beginPath(); g.moveTo(760, 1180); g.lineTo(900, 1180); g.lineTo(860, 1100); g.lineTo(800, 1100); g.closePath(); g.fill();
    g.fillStyle = "#a0502c"; g.fillRect(150, 1330, 110, 70);
  });
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => flor(g, t, su(tr(t, T0, Tpac + 0.4))));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
import { flor as florJ } from "../piezas.js";
function flor(g, t, u) { florJ(g, t, 205, 1335, 160 + 140 * u, tr(u, 0.6, 1), "#ef6a8a", 0.8); }
