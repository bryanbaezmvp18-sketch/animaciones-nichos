import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…y por las personas que todavía puedo abrazar.» Zoom: su esposo, su hijo y su hija corren a abrazarla; los cuatro juntos.
export const desde = (vv) => vv.frase(2).t("personas") - 0.3;
export const entrada = "zoom";
const T0 = f(2).t("personas") - 0.3, Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  const j = ap(t, f(2).t("puedo") - 0.3, f(2).t("abrazar") + 0.2);
  p.abrazoLado(g, t, p.MAMI, p.ESPOSO, 540, 1760, 1.05, { caraA: "feliz", caraB: "sonrie", juntos: j, luz: 0.3 });
  p.quien(g, t, p.NINO, mz(-100, 360, j), 1840, 0.8, { cara: "feliz", pose: "brazos abiertos", semilla: 51 });
  p.quien(g, t, p.NINA, mz(1180, 720, j), 1840, 0.8, { cara: "feliz", pose: "brazos abiertos", semilla: 52 });
  p.corazonesSuben(g, t, 540, 1000, tr(t, f(2).t("abrazar"), Tfin + 0.6));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
