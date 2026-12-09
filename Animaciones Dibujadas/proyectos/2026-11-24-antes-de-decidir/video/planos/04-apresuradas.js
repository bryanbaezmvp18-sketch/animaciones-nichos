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
// «…tomamos decisiones apresuradas.» Barrido al escritorio: firma deprisa, sin mirar; en «apresuradas» los papeles vuelan.
export const desde = (vv) => vv.frase(2).t("tomamos");
export const entrada = "barrido";
const T0 = f(2).t("tomamos"), Tdec = f(2).t("decisiones"), Tapr = f(2).t("apresuradas"), Tfin = f(3).inicio;
const cam = (t) => ({ x: 640, y: mz(1240, 1200, su(tr(t, T0, Tfin))), z: mz(1.6, 1.4, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tapr, 0.06));
  const firma = tr(t, Tdec - 0.1, Tapr);
  p.escritorio(g, t, c, { P: k.postura("sentada", "sostiene algo", 0.85, { torso: 0.25, cuello: 0.1, brazoA: Math.sin(t * 30) * 0.05 * (firma < 1 ? 1 : 0) }), pluma: { baja: 1 }, firma, volando: tr(t, Tapr, Tfin + 0.3), triste: 0.6 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
