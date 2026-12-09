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
// «…detente un momento y habla con Dios.» Zoom: la pluma se detiene en el aire; la deja, cierra los ojos y junta las
// manos para orar.
export const desde = (vv) => vv.frase(1).t("detente");
export const entrada = "zoom";
const T0 = f(1).t("detente"), Tmom = f(1).t("momento"), Thab = f(1).t("habla"), Tfin = f(2).inicio;
const cam = (t) => ({ x: mz(620, 520, su(tr(t, T0, Tfin))), y: mz(1240, 1150, su(tr(t, T0, Tfin))), z: mz(1.8, 1.6, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), u = su(tr(t, Tmom - 0.1, Thab));
  p.escritorio(g, t, c, { P: k.postura("sentada", null, 0, { brazoA: mz(1.25, 0.45, u) - 0.55, codoA: mz(0.35, 1.75, u) - 0.75, brazoB: mz(0.5, 0.4, u) - 0.5, codoB: mz(0.7, 1.7, u) - 0.7 }), pluma: u < 0.3 ? { baja: 0.92 * (1 - u * 2) } : null, ojos: su(tr(t, Thab - 0.2, Thab + 0.2)), triste: 0.2, extra(g, s) {
    if (u > 0.6) m.manosJuntas(g, s.manoA[0] + 8, s.manoA[1] + 6, 0.95);
    k.luzCalida(g, s.cabeza[0], s.cabeza[1] - 100, 420, 0.6 * su(tr(t, Thab, Tfin)));
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
