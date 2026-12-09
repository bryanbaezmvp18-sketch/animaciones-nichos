import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Que muchas veces quienes más daño te hicieron…» Barrido a la sala iluminada: tres personas de pie; en «daño»
// salen de ellas palabras rojas, afiladas, que vuelan hacia la cámara.
export const desde = (vv) => vv.frase(1).t("que", 2);
export const entrada = "barrido";
const T0 = f(1).t("que", 2), Tdano = f(1).t("dano"), Tson = f(1).t("son");
const cam = (t) => ({ x: 540, y: mz(1260, 1220, su(tr(t, T0, Tson))), z: mz(1.0, 1.12, su(tr(t, T0, Tson))) });
const az = k.azar(31);
const VUELAN = p.FILOS.map((texto, i) => ({ texto, de: p.SALA.personas[i % 3], t0: Tdano - 0.35 + i * 0.09, dx: (az() - 0.5) * 700, dy: (az() - 0.5) * 500 - 150, rot: (az() - 0.5) * 0.5 }));
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaSala(g, t, c, { risa: 0.2 });
  for (const w of VUELAN) {
    const u = tr(t, w.t0, w.t0 + 0.75);
    if (u <= 0) continue;
    const sx = 540 + (w.de[0] - c.x) * c.z, sy = 960 + (w.de[1] - 330 - c.y) * c.z;
    const e = k.entra(u), x = mz(sx, 540 + w.dx, e), y = mz(sy, 1100 + w.dy, e);
    p.palabraFilo(g, w.texto, x, y, mz(18, 64, e * e), w.rot * e, Math.min(1, u * 5) * (1 - su(tr(t, Tson - 0.3, Tson - 0.05))));
  }
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4 });
}
