import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto, medidas } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «…y has sentido que Dios no te responde?» Barrido hacia arriba en «y»: la cámara sube con las palabras de luz por el
// cielo de noche; en «responde» se deshacen en chispas. Cielo vacío; corte al llorar en «Has».
import { PALABRAS, palabraEn, cielo } from "../oracion.js";
const f1 = v.frase(1), Tsent = f1.t("y"), Tresp = f1.t("responde"), Tfin = v.frase(2).inicio;
export const desde = "y";
export const entrada = "barrido-v";
const S0 = medidas(k.postura("arrodillada", null, 0, { cuello: 0.15 }));
const cy = cl([[Tsent - 0.2, 300], [Tresp - 0.3, -2300], [Tfin, -2380]]), cz = cl([[Tsent - 0.2, 1.1], [Tresp - 0.3, 0.75], [Tfin, 0.72]]);
const cam = (t) => ({ x: 560, y: cy(t), z: cz(t) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = cam(t);
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  cielo(g, t);
  for (const p of PALABRAS) {
    const q = palabraEn(p, t, S0.manoA);
    if (q.a < 0) continue;
    const se = 1 - su(tr(t, Tresp - 0.2 + p.f * 0.15, Tresp + 0.35 + p.f * 0.15));
    const sy = 960 + (q.y - c.y) * c.z;
    m.palabraLuz(g, p.texto, q.x, q.y, (p.tam * 1.15) / c.z, su(tr(q.a, 0, 0.35)) * se * su(tr(sy, 470, 600)));
    if (se < 1 && se > 0) { const az = k.azar(p.t0 * 1000 | 0); for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(255,214,150,${se})`; g.fillRect(q.x + (az() - 0.5) * 220 * (1 - se), q.y - az() * 120 * (1 - se), 5 / c.z, 5 / c.z); } }
  }
  g.restore();
  m.acabado(g, t, { dx: 0, dy: c.y * 0.6, bloom: 0.45, bokeh: 0.5 });
}
