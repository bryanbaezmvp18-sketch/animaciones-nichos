import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const manana = (g) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#f6c890"); bg.addColorStop(1, "#7a4a30"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); k.luzCalida(g, 540, 800, 1000, 0.7); };
const ESPOSO = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSO, ...o, t, esc });
const HIJA = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «Señor, hoy comienza una nueva semana,» Barrido: los días de la semana se encienden, uno tras otro, empezando por el lunes.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tsem = f(2).t("semana"), Tfin = f(2).t("y");
export function dibuja(g, t) {
  manana(g);
  zoomEn(g, 540, 1150, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const dias = ["L", "M", "M", "J", "V"];
    dias.forEach((d, i) => { const x = 540 + (i - 2) * 190, y = 1150, a = su(tr(t, T0 + 0.3 + i * 0.25, T0 + 0.6 + i * 0.25)); g.fillStyle = k.mezColor("#efe6d6", i === 0 ? "#4f9690" : "#F2A65A", a); k.redondo(g, x - 80, y - 110, 160, 220, 18); g.fill(); g.fillStyle = a > 0.5 ? "#fff" : "#3a2a20"; g.font = "800 80px Figtree"; g.textAlign = "center"; g.fillText(d, x, y + 28); if (a > 0) k.brillo(g, x, y, 200, "255,226,170", 0.5 * a); });
  });
  k.palabraAnimada(g, "NUEVA SEMANA", 540, 760, t, Tsem - 0.2, { tam: 90 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
