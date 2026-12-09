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
// «Que este lunes no comience con miedo, sino con esperanza.» Destello: la sombra del miedo detrás de ella se deshace y sale el
// sol; ella sonríe.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tmie = f(9).t("miedo"), Tesp = f(9).t("esperanza"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  const c = { x: 540, y: 1280, z: mz(1.15, 1.25, su(tr(t, T0, Tfin))) };
  const u = su(tr(t, Tesp - 0.4, Tesp + 0.3));
  p.amanecer(g, t, c, 0.2 + 0.8 * u);
  p.conCam(g, c, (g) => {
    p.sombraMiedo(g, t, 690, 1720 - k.altoCabeza("mujer") * 1.15, 1.15, tr(t, Tmie, Tesp + 0.3), 0.85);
    p.ellaPie(g, t, 450, 1730, 1.1, { cara: k.expresion("preocupada", "feliz", u), pose: k.poseFrente("se abraza", "brazos abiertos", u), luz: u, semilla: 14 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4 });
}
