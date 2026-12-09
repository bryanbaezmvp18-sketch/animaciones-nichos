import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as mi from "../miedo.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// «Y agradece por todas las veces que Dios te dio fuerzas cuando creías no tener ninguna.» Destello: arrodillada junto a
// la cama, ora mirando arriba; a su alrededor se encienden en oro los recuerdos de lo que superó.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = f(8).inicio, Tagr = f(8).t("agradece"), Tfue = f(8).t("fuerzas"), Tnin = f(8).t("ninguna"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  const luz = su(tr(t, T0, Tagr + 0.4));
  zoomEn(g, 540, 1200, mz(1.0, 1.22, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tfue, 0.05), () => {
    p.camaNoche(g, t, 1);
    k.rayosLuz(g, t, 540, -200, 0, 700, 1600, 0.6 * luz);
    const s = k.figura(g, 520, 1770, { ...p.ELLA, postura: "arrodillada", cara: "ora arriba", pose: k.poseFrente("orando", "orando alto", su(tr(t, Tfue - 0.3, Tfue + 0.3))), t, esc: 1.2, luz, semilla: 15 });
    p.recuerdos(g, t, s.cabeza[0], s.cabeza[1] + 40, tr(t, Tagr, Tfue + 0.6));
    const est = su(tr(t, Tnin - 0.3, Tnin + 0.4)); k.luzCalida(g, s.cabeza[0], s.cabeza[1], 900, 0.9 * est); k.brillo(g, s.cabeza[0], s.cabeza[1] - 100, 600, "255,214,150", 0.6 * est);
  });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
