import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Al amanecer: la muralla del este brilla dorada y se hunde; la cámara pasa por encima hasta la plaza, donde las cajas
// de la gente se deshacen en luz dorada.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "amanecer", niebla: [200, 1200], post: { bloom: 0.8, umbral: 0.75, vineta: 0.4, calidez: 1 } });
  const C = m.ciudad(E, { noche: false, gente: 26, animo: "quieto" });
  m.conCajas(C.gente, 5);
  for (const g of C.gente.gente) g.rumbo = Math.atan2(30 - g.pos[0], 0 - g.pos[2]);
  const f = v.frase(15), Mu = f.t("murallas"), Ds = f.t("desintegraron");
  // la onda llega desde el sur: el tramo tarda más cuanto más lejos está de +z; la puerta sur se queda para el plano siguiente
  const retraso = (a) => { const d = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); return d < 0.12 ? 99 : 0.15 + (d / Math.PI) * 0.9; };
  for (const g of C.gente.gente) k.rafaga(E, { en: Ds + (g.fase % 1) * 0.3, centro: [g.pos[0] + 0.8, 3.2, g.pos[2] + 0.8], color: "#ffd36a", n: 40, fuerza: 3, tam: 0.3 });
  k.particulas(E, "brillos", { centro: [0, 6, 0], caja: [40, 10, 40], n: 200, inicio: Ds });
  k.particulas(E, "polvo", { centro: [78, 8, 0], caja: [10, 20, 160], n: 300, color: "#ffe0a0", inicio: Mu });
  E.sombraEn([20, 0, 0], 70);
  const cam = k.ruta([[desde - 0.3, { pos: [190, 70, 60], mira: [60, 10, 0], fov: 58 }], [Ds - 0.6, { pos: [70, 34, 10], mira: [20, 4, 0], fov: 54 }], [hasta + 0.3, { pos: [26, 10, 10], mira: [0, 3, 0], fov: 54 }]]);
  return (t) => {
    C.muralla.derrumbe(t, Mu - 0.3, 1.4, retraso);
    const des = k.tramo(t, Ds - 0.1, Ds + 0.5);
    for (const g of C.gente.gente) { const u = k.tramo(t, Ds + (g.fase % 1) * 0.3 - 0.1, Ds + (g.fase % 1) * 0.3 + 0.3); g.caja.scale.setScalar(Math.max(0.001, 1 - k.entra(u))); g.cara = u > 0.5 ? "sorpresa" : "normal"; g.pose = u > 0.6 ? (tt) => k.poseBrazosArriba(0.7, tt * 6 + g.fase) : null; }
    C.gente.mover(t);
    E.post.tinte = ["#ffd36a", 0.12 * des * (1 - k.tramo(t, Ds + 0.8, Ds + 1.8))];
    k.camara(E, cam(t), { t, mano: 0.4 });
  };
}
