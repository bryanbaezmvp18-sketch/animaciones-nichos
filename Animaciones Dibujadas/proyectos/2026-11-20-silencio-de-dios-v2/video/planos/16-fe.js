import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto, medidas } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «No pierdas la fe…» Corte: el cuarto a oscuras; en «fe» la vela se enciende otra vez, con su destello.
const f9 = v.frase(9), T0 = f9.inicio, Tfe = f9.t("fe"), Tves = f9.t("ves");
export const desde = (vv) => vv.frase(9).inicio;
export const enciende = Tfe + 0.02;
const cam = (t) => { const u = su(tr(t, T0, Tves)); return { x: mz(650, 630, u), y: mz(1060, 1050, u), z: mz(2.0, 2.3, u) }; };
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, enciende, 0.05));
  const llama = k.entra(tr(t, enciende, enciende + 0.25));
  escenaCuarto(g, t, c, { reloj: 6, largo: 0.28, llama, oscuro: 0.84 * (1 - 0.75 * su(tr(t, enciende, enciende + 0.6))) });
  const fg = tr(t, enciende - 0.02, enciende + 0.45);
  if (fg > 0 && fg < 1) k.brillo(g, 540 + (m.VELA[0] - c.x) * c.z, 960 + (m.VELA[1] - 110 - c.y) * c.z, 520, "255,214,150", Math.sin(Math.PI * fg) * 0.9);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
