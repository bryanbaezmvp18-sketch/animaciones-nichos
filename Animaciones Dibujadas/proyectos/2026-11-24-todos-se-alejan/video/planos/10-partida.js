import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// una cámara cenital (con giro): { x, y, z, rot }
const camArriba = (g, c) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); g.save(); g.translate(540, 960); g.rotate(c.rot || 0); g.scale(c.z, c.z); g.translate(-c.x, -c.y); };
// «No confundas la soledad con el abandono.» Corte a la pantalla partida: a la izquierda «SOLEDAD»: ella sola, con su
// vela, pero con una mano de luz detrás; a la derecha «ABANDONO»: un banco vacío en la oscuridad, y la palabra se tacha.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tsol = f(7).t("soledad"), Taba = f(7).t("abandono"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  const luz = su(tr(t, Tsol - 0.2, Tsol + 0.5));
  p.partida(g, t, (g, x) => {
    const bg = g.createLinearGradient(0, 560, 0, 1660); bg.addColorStop(0, "#1a1210"); bg.addColorStop(1, "#2a1c14"); g.fillStyle = bg; g.fillRect(x, 560, 480, 1100);
    m.manoLuz(g, x + 250, 1150, 1.7, 0, luz);
    const P = k.conVida(k.postura("encorvada"), t, 4);
    g.fillStyle = "#3a2618"; g.fillRect(x + 110, 1460, 220, 16);
    k.persona(g, x + 170, 1460, P, { esc: 0.62, t, triste: 0.6 });
    m.vela(g, t, x + 380, 1640, 0.6, 0.6, 1);
  }, (g, x) => {
    g.fillStyle = "#0a0a0e"; g.fillRect(x, 560, 480, 1100);
    g.fillStyle = "#1a1416"; g.fillRect(x + 120, 1460, 240, 16); g.fillRect(x + 130, 1476, 10, 160); g.fillRect(x + 340, 1476, 10, 160);
    k.luzCalida(g, x + 240, 1500, 300, 0.12, "150,160,200");
  }, tr(t, Taba, Taba + 0.5));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.3 });
}
