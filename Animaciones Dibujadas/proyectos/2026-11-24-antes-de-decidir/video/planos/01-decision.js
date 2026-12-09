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
// «Antes de tomar esa decisión que puede cambiar tu vida…» Fotograma 0: de noche, en su escritorio; la cámara entra
// deprisa mientras la pluma baja hacia el papel para firmar.
export const desde = 0;
const Tdec = f(1).t("decision"), Tvid = f(1).t("vida"), Tdet = f(1).t("detente");
const lz = Math.log;
const cx = cl([[0, 560], [1.2, 660], [Tdet, 680]]), cy = cl([[0, 1100], [1.2, 1240], [Tdet, 1260]]), cz = cl([[0, lz(0.85)], [1.2, lz(1.7)], [Tdet, lz(1.9)]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: Math.exp(cz(t)) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tdec, 0.05));
  p.escritorio(g, t, c, { pluma: { baja: su(tr(t, 0.2, Tvid)) * 0.92 } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
