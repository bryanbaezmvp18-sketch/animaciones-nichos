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
// «…no tienes que caminar dominado por el miedo. Amén.» Barrido al camino al amanecer: camina tranquila hacia la luz; su
// sombra oscura de miedo la sigue y en «miedo» se deshace en el aire. «AMÉN».
export const desde = (vv) => vv.frase(10).t("no");
export const entrada = "barrido";
const T0 = f(10).t("no"), Tcam = f(10).t("caminar"), Tmie = f(10).t("miedo"), Tamen = f(11).t("amen"), FIN = v.duracion;
const xEn = (t) => mz(-300, 450, tr(t, T0, FIN));
const cam = (t) => { const x = xEn(t); return { x: x + 40, y: pu.yCamino(x) - 300, z: mz(1.0, 0.8, su(tr(t, Tmie, FIN))) }; };
export function dibuja(g, t) {
  const c = cam(t), x = xEn(t), se = su(tr(t, Tmie - 0.1, Tmie + 0.8));
  pu.camino(g, t, c, 1, (g) => {
    const P = k.andando((t - T0) * 6.5), y = (xx) => pu.yCamino(xx) - k.alturaCadera(P) * 0.8;
    if (se < 1) {
      const xs = x - 190;
      g.save(); g.globalAlpha = 0.85 * (1 - se); k.persona(g, xs, y(xs), k.andando((t - T0) * 6.5 + 0.4), { esc: 0.8, t, ropa: pu.SOMBRA, triste: 0 }); g.restore();
      if (se > 0) { const az = k.azar(7); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(30,24,28,${(1 - se) * az()})`; g.fillRect(xs + (az() - 0.5) * 140, y(xs) - az() * 320 - se * 200 * az(), 6, 6); } }
    }
    k.persona(g, x, y(x), P, { esc: 0.8, t, triste: 0 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 760, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
