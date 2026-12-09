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
// «Ayúdame a dejar atrás las preocupaciones de ayer y a recibir este nuevo comienzo con alegría.» Barrido: deja en el suelo el
// saco pesado de ayer y sigue sonriendo, feliz.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tatr = f(10).t("atras"), Tale = f(10).t("alegria"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  manana(g);
  const suelta = su(tr(t, Tatr - 0.2, Tatr + 0.4)), al = su(tr(t, Tale - 0.4, Tale + 0.3));
  zoomEn(g, 540, 1300, mz(1.0, 1.08, su(tr(t, T0, Tfin))), () => {
    const s = p.ellaPie(g, t, mz(540, 640, su(tr(t, Tatr + 0.4, Tfin))), 1800, 1.2, { cara: k.expresion("cansada", "ríe", al), pose: k.poseFrente(k.poseFrente("sostiene", "abajo", suelta), "brazos abiertos", al), inclina: 0.12 * (1 - suelta), luz: al, semilla: 15 });
    p.saco(g, mz(medio(s)[0], 420, suelta), mz(medio(s)[1] + 40, 1720, suelta * suelta), 0.85, suelta * 0.4);
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
