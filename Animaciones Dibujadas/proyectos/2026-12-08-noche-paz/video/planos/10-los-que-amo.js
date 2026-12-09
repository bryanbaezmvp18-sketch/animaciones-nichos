import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…y cuida a las personas que amo,» Fundido: dentro, su esposa y su hija se abrazan en la sala con la lámpara encendida; corazones suben.
export const desde = (vv) => vv.frase(5).t("y");
export const entrada = "fundido";
const T0 = f(5).t("y"), Tfin = f(5).t("esten");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.12, z1: 1.04, oscuro: 0.25 });
  p.noche(g, 0.15);
  p.abrazoLado(g, t, p.ESPOSA, p.HIJA, 540, 1780, 1.1, { caraA: "sonrie", caraB: "feliz", luz: 0.4 });
  p.corazonesSuben(g, t, 540, 1000, tr(t, f(5).t("personas"), Tfin + 0.6));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
