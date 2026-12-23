import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cámara despega sobre la ciudad de noche y cruza la muralla hacia tres monstruos gigantes que rugen.
export default function ({ hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [180, 1100], post: { bloom: 0.7, vineta: 0.45 } });
  m.ciudad(E, { noche: true, gente: 10 });
  const T = v.t("monstruos");
  const mons = [[-26, 0, 136, 0.15], [2, 0, 152, 0], [28, 0, 132, -0.2]].map(([x, y, z, ru]) => ({ c: m.criatura(E, { esc: 4.2 }), x, z, ru }));
  k.particulas(E, "polvo", { centro: [0, 10, 120], caja: [160, 30, 60], color: "#ff9a6a", n: 300 });
  E.sombraEn([0, 0, 100], 90);
  const cam = k.ruta([[0, { pos: [0, 120, -30], mira: [0, 20, 110], fov: 58 }], [T - 0.4, { pos: [0, 62, 58], mira: [0, 40, 145], fov: 62 }], [hasta + 0.4, { pos: [0, 56, 70], mira: [0, 44, 145], fov: 60 }]]);
  return (t) => {
    mons.forEach((o, i) => {
      const ruge = k.entra(k.tramo(t, T - 0.3 + i * 0.08, T + 0.1 + i * 0.08)) * (1 - k.tramo(t, T + 1.4, T + 1.9));
      o.c.poner({ pos: [o.x, 0, o.z], rumbo: Math.PI + o.ru, anda: null, brazos: [0.4 + 1.2 * ruge, 0.4 + 1.2 * ruge], abre: [0.4 + 0.5 * ruge, 0.4 + 0.5 * ruge], boca: 0.2 + 0.8 * ruge + 0.1 * Math.sin(t * 9 + i), cab: [0.1 * Math.sin(t + i), -0.25 * ruge], ojos: 0.8 + 0.6 * ruge });
    });
    k.camara(E, cam(t), { t, golpes: [T, T + 0.25], fuerza: 1.4, mano: 0.4 });
  };
}
