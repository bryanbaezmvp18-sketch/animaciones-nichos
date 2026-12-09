import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…dame sabiduría para corregirlos mañana.» Fundido: la Biblia abierta junto a la lámpara; un rayo de luz baja sobre sus páginas.
export const desde = (vv) => vv.frase(6).t("dame");
export const entrada = "fundido";
const T0 = f(6).t("dame"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2236", "#0a0810");
  p.zoomEn(g, 540, 1250, mz(1.0, 1.1, u(t)), () => {
    g.fillStyle = "#4a3424"; g.fillRect(-100, 1380, 1280, 600);
    k.objeto(g, "lampara", 900, 1200, 1.3);
    k.luzCalida(g, 900, 1100, 600, 0.6);
    k.objeto(g, "biblia", 480, 1250, 3.4);
    k.objeto(g, "rosario", 760, 1450, 1.2);
  });
  const l = su(tr(t, f(6).t("sabiduria") - 0.2, f(6).t("sabiduria") + 0.5));
  k.rayosLuz(g, t, 500, -100, 0, 380, 1500, 0.8 * l);
  k.brillo(g, 500, 1300, 500, "255,226,170", 0.6 * l);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
