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
// «…hoy tengo una nueva oportunidad para levantarme, luchar y seguir creyendo.» Zoom: se levanta («LEVANTARME»), se planta
// firme («LUCHAR») y mira al cielo con fe («CREYENDO»).
export const desde = (vv) => vv.frase(11).t("hoy");
export const entrada = "zoom";
const T0 = f(11).t("hoy"), Tlev = f(11).t("levantarme"), Tluc = f(11).t("luchar"), Tcre = f(11).t("creyendo"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  calido(g);
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.4 + 0.4 * su(tr(t, Tcre - 0.3, Tcre + 0.3)));
  const lev = su(tr(t, Tlev - 0.3, Tlev + 0.2)), luc = su(tr(t, Tluc - 0.2, Tluc + 0.2)), cre = su(tr(t, Tcre - 0.3, Tcre + 0.2));
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => dos(g, lev,
    () => k.figura(g, 540, 1800, { ...p.ELLA, postura: "arrodillada", cara: "cansada", pose: "abajo", t, esc: 1.2, semilla: 16 }),
    () => k.figura(g, 540, 1800, { ...p.ELLA, cara: k.expresion({ enojo: 0.3, sonrisa: 0.2 }, "ora arriba", cre), pose: k.poseFrente(k.poseFrente("abajo", "en la cintura", luc), "manos al cielo", cre), luz: 0.5 + 0.5 * cre, t, esc: 1.2, semilla: 16 })));
  k.palabraAnimada(g, "LEVANTARME", 540, 680, t, Tlev - 0.05, { tam: 90, sale: Tluc - 0.2 });
  k.palabraAnimada(g, "LUCHAR", 540, 680, t, Tluc - 0.05, { tam: 110, sale: Tcre - 0.2 });
  k.palabraAnimada(g, "CREYENDO", 540, 680, t, Tcre - 0.05, { tam: 100 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
