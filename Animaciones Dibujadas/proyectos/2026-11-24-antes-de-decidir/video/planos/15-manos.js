import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const SENT = { musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4 };
const ORANDO_SENTADA = k.postura("sentada", null, 0, { brazoA: 0.45, codoA: 1.75, brazoB: 0.4, codoB: 1.7, cuello: 0.1 });
const vacio = (g, luz = 0, col = ["#07070c", "#141018"]) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, col[0]); bg.addColorStop(1, col[1]); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "#0c0a0c"; g.fillRect(0, 1650, 1080, 270); if (luz > 0) { k.luzCalida(g, 540, 1300, 900, luz); } };
// «Porque cuando pones tus decisiones en manos de Dios,» Destello: unas manos de luz reciben su papel firmado y lo
// sostienen.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "destello";
const T0 = f(10).inicio, Tdec = f(10).t("decisiones"), Tman = f(10).t("manos"), Tfin = f(10).t("no");
export function dibuja(g, t) {
  const bg = g.createRadialGradient(540, 1100, 0, 540, 1100, 1300); bg.addColorStop(0, "#2a1c14"); bg.addColorStop(1, "#070505"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const llega = su(tr(t, Tdec - 0.3, Tman)), y = mz(1500, 1120, llega);
  k.rayosLuz(g, t, 540, -150, 0, 700, 1400, 0.7);
  m.manoLuz(g, 380, 1260, 1.5, 0.9, su(tr(t, T0, Tman)));
  m.manoLuz(g, 700, 1260, 1.5, -0.9, su(tr(t, T0, Tman)));
  g.save(); g.translate(540, y); g.rotate(-0.06 + Math.sin(t) * 0.02);
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 30; g.fillStyle = "#ffe8b8"; g.fillRect(-170, -220, 340, 440); g.shadowColor = "rgba(0,0,0,0)";
  g.fillStyle = "rgba(120,90,40,0.35)"; for (let i = 0; i < 8; i++) g.fillRect(-130, -170 + i * 36, 260 - (i % 3) * 40, 9);
  g.strokeStyle = "#a8741e"; g.lineWidth = 4; g.beginPath(); for (let x = 0; x <= 130; x += 3) { const yy = 150 + Math.sin(x * 0.18) * 6; x ? g.lineTo(-60 + x, yy) : g.moveTo(-60, yy); } g.stroke();
  g.restore();
  k.brillo(g, 540, y, 420, "255,214,150", 0.5 * llega);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.6 });
}
