import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escenaCuarto, medidas } from "../cuarto.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «¿Alguna vez has orado con todas tus fuerzas…» Fotograma 0: pegados a su ojo con la vela reflejada; la cámara sale
// disparada hacia atrás (con desenfoque) hasta verla arrodillada orando; de sus manos salen palabras de luz.
// «fuerzas»: golpe de zoom. Se va con un barrido hacia arriba en «y».
import { PALABRAS, palabraEn } from "../oracion.js";
export const desde = 0;
const f1 = v.frase(1), Tfuer = f1.t("fuerzas"), Tsent = f1.t("y");
const P = k.postura("arrodillada", null, 0, { cuello: 0.15 }), S0 = medidas(P);
const lz = (x) => Math.log(x);
const cx = cl([[0, S0.ojo[0] + 4], [0.9, 520], [1.9, 560], [Tsent, 580]]), cy = cl([[0, S0.ojo[1]], [0.9, 1110], [1.9, 1160], [Tsent, 1120]]);
const cz = cl([[0, lz(13)], [0.9, lz(3.0)], [1.9, lz(1.55)], [Tsent, lz(1.42)]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: Math.exp(cz(t)) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tfuer, 0.07));
  escenaCuarto(g, t, c, { P, extra(g, s) {
    const cerca = 1 - su(tr(t, 0.3, 1.0));
    if (cerca > 0) {
      const x = s.ojo[0] - 2, y = s.ojo[1];
      g.save(); g.globalAlpha = cerca;
      g.fillStyle = "#f3ece4"; g.beginPath(); g.ellipse(x, y, 10, 7.5, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#3a2214"; g.beginPath(); g.arc(x + 3, y, 5.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#0c0705"; g.beginPath(); g.arc(x + 3, y, 3, 0, Math.PI * 2); g.fill();
      g.fillStyle = "rgba(255,220,150,0.95)"; g.beginPath(); g.ellipse(x + 5, y - 2, 1.2, 2, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "rgba(200,225,250,0.75)"; g.beginPath(); g.ellipse(x + 1, y + 7.5, 5.5, 1.8, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    for (const p of PALABRAS) {
      const q = palabraEn(p, t, s.manoA);
      if (q.a < 0) continue;
      const sy = 960 + (q.y - c.y) * c.z;
      m.palabraLuz(g, p.texto, q.x, q.y, (p.tam * 1.15) / c.z, su(tr(q.a, 0, 0.35)) * su(tr(sy, 470, 600)));
    }
  } });
  m.acabado(g, t, { dx: c.x * 0.5, dy: c.y * 0.5, bloom: 0.4 });
}
