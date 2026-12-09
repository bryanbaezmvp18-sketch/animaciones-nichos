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
// «Pero escucha esto…» Zoom: el escritorio en calma, la lámpara encendida; ella, quieta.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "zoom";
const T0 = f(4).inicio, Tfin = f(5).inicio;
export function dibuja(g, t) {
  const c = { x: 620, y: mz(1180, 1160, su(tr(t, T0, Tfin))), z: mz(1.0, 1.12, su(tr(t, T0, Tfin))) };
  p.escritorio(g, t, c, { P: ORANDO_SENTADA, ojos: 1, triste: 0, extra(g, s) { m.manosJuntas(g, s.manoA[0] + 8, s.manoA[1] + 6, 0.95); } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45, aire: 0.5 });
}
