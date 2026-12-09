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
// «Antes de dar el próximo paso, ora, reflexiona y confía.» Barrido al camino al amanecer: con el pie en el aire; en
// «ora» junta las manos; en «reflexiona» cierra los ojos; en «confía» pisa un escalón de luz que aparece delante.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tpas = f(9).t("paso"), Tora = f(9).t("ora"), Tref = f(9).t("reflexiona"), Tcon = f(9).t("confia"), Tfin = f(10).inicio;
const X = 120;
const xEn = (t) => X + 260 * su(tr(t, Tcon, Tfin));
const cam = (t) => { const x = xEn(t); return { x: x + 60, y: pu.yCamino(x) - 280, z: mz(1.05, 1.5, su(tr(t, T0, Tcon))) * mz(1, 0.8, su(tr(t, Tcon, Tfin))) }; };
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tora, 0.05) * k.golpeZoom(t, Tref, 0.05)), x = xEn(t), anda = t > Tcon;
  const ora = su(tr(t, Tora - 0.2, Tora + 0.3)) * (1 - su(tr(t, Tcon - 0.2, Tcon)));
  const P = anda ? k.andando((t - Tcon) * 6.5 + 1.2) : k.postura("de pie", null, 0, { musloA: 0.5 * (1 - ora), rodillaA: -0.6 * (1 - ora), brazoA: 0.95 * ora, codoA: 1.75 * ora, brazoB: 0.9 * ora, codoB: 1.7 * ora, cuello: 0.15 });
  pu.camino(g, t, c, 0.9, (g) => {
    const s = k.persona(g, x, pu.yCamino(x) - k.alturaCadera(P) * 0.8, P, { esc: 0.8, t, triste: 0, ojos: su(tr(t, Tref - 0.2, Tref + 0.2)) * (1 - su(tr(t, Tcon - 0.1, Tcon + 0.1))) });
    if (ora > 0.6) m.manosJuntas(g, s.manoA[0] + 6, s.manoA[1] + 5, 0.75);
    const luz = su(tr(t, Tcon - 0.3, Tcon + 0.2)), ex = X + 200;
    if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${0.7 * luz})`; g.beginPath(); g.ellipse(ex, pu.yCamino(ex) - 6, 90, 16, -0.07, 0, Math.PI * 2); g.fill(); g.restore(); k.brillo(g, ex, pu.yCamino(ex) - 6, 200, "255,214,150", luz); }
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
