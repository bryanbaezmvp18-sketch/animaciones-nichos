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
// «Si llegan bendiciones, que nunca me falte la gratitud.» Destello: caen luces doradas sobre ella; con las manos en el pecho,
// da gracias. «GRATITUD».
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tben = f(7).t("bendiciones"), Tgra = f(7).t("gratitud"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  calido(g);
  k.rayosLuz(g, t, 540, -200, 0, 800, 1700, 0.7);
  zoomEn(g, 540, 1300, mz(1.05, 1.15, su(tr(t, T0, Tfin))), () => {
    p.ellaPie(g, t, 540, 1800, 1.25, { cara: k.expresion("sorpresa", "paz", su(tr(t, Tgra - 0.4, Tgra + 0.2))), pose: k.poseFrente("manos al cielo", "manos al pecho", su(tr(t, Tgra - 0.4, Tgra + 0.2))), luz: 1, semilla: 12 });
    const az = k.azar(41); for (let i = 0; i < 30; i++) { const d = az(), x = 140 + az() * 800, y = ((t - Tben + d * 2) * 260) % 1400 + 300; if (t < Tben - 0.2) continue; k.brillo(g, x, y, 30 + az() * 20, "255,214,150", 0.8); }
  });
  k.palabraAnimada(g, "GRATITUD", 540, 700, t, Tgra - 0.05, { tam: 110 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
