import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…tu historia todavía puede tener capítulos maravillosos.» Zoom: un libro enorme se abre, sus hojas pasan y de sus páginas sale una luz dorada.
export const desde = (vv) => vv.frase(14).t("tu");
export const entrada = "zoom";
const T0 = f(14).t("tu"), Tfin = f(15).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3040", "#120a10");
  const pasa = tr(t, f(14).t("capitulos") - 0.3, f(14).t("maravillosos") + 0.4);
  p.zoomEn(g, 540, 1200, mz(1.0, 1.1, u(t)), () => p.libroAbierto(g, t, 540, 1250, 1.05, pasa, su(tr(t, f(14).t("capitulos"), f(14).t("maravillosos") + 0.3))));
  p.corazonesSuben(g, t, 540, 1000, tr(t, f(14).t("maravillosos"), Tfin + 0.5));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
