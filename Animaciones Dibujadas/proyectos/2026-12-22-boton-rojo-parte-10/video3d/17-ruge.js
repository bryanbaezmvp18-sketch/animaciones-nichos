import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El padre ruge: visor encendido, brazos en alto y energía verde.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const J = m.jugador2(E), j = J.P; const An = [0, 1].map(() => m.anillo(E, "#4cff9a")), L = k.luz(E, { pos: [0, 6, 5], color: "#4cff9a", fuerza: 60, alcance: 20 }); k.particulas(E, "magia", { centro: [0, 5, -1], caja: [10, 10, 4], n: 160, colores: ["#4cff9a", "#d8ffe9"] });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    J.capa(t, 4); J.brillo(1.6); const f = v.frase(8), s = k.suave(k.tramo(t, desde, desde + 0.3)); L.intensity = 60 + 40 * Math.sin(t * 25); An.forEach((a, i) => { const w = k.tramo(t, desde + 0.25 + i * 0.35, desde + 0.95 + i * 0.35); a([0, 0.4, 0], 1 + 12 * w, w > 0 ? 1 - w : 0); });
    j.poner({ pos: [0, 0.8 * s, 0], rumbo: 0, pose: { ...k.POSE_QUIETA, bi: [0.5, 1.7 * s], bd: [0.5, 1.7 * s], pi: [0.1, 0.2], pd: [-0.1, 0.2], tronco: -0.12 }, cara: "grita", boca: 0.6 + 0.4 * Math.sin(t * 20) });
    k.camara(E, { pos: [3 - 3.4 * u, 1.2 + 0.8 * u, 11.5 - 2.5 * u], mira: [0, 4.8, 0], fov: 56, giro: 0.18 - 0.2 * u }, { t, mano: 1.1, golpes: [desde + 0.2, desde + 0.6], fuerza: 0.8 });
  };
}
