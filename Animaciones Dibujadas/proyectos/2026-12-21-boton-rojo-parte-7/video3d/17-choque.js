import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La moto golpea el otro lado y él sale volando.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [160, 900] }), B = m.puenteRoto(E), yo = k.personaje(E, m.ROPA.prota), M = m.moto(E);
  const I = desde + 0.2, D = m.trozos(E, { en: I, centro: [0, 0.4, 32], n: 90, colores: ["#4a4c54", "#ff3b30", "#d0d4da"], fuerza: 9, tam: 0.5, dir: [0, 0.8, 0.8], caja: [1.5, 0.3, 1.5] }); k.rafaga(E, { en: I, centro: [0, 0.5, 32], n: 260, color: "#ffc04a", fuerza: 15 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    B.cae(t, desde - 1.3); D(t); const w = Math.max(0, t - I), y = t < I ? 22 * (I - t) : 0, z = t < I ? 32 - 20 * (I - t) : 32 + 12 * w * (1 - 0.35 * w); M.g.position.set(-1.6 * w, y, z); M.g.rotation.set(0.25, 0.5 * w, -1.35 * k.entra(k.tramo(t, I, I + 0.4)));
    yo.poner({ pos: [1.2 * w, y + 1.1 + (t < I ? 0 : Math.max(-1.1, 7 * w - 9 * w * w)), z + 9 * w], rumbo: 0, pose: t < I ? m.poseMoto(t) : { ...k.poseBrazosArriba(0.8, t * 12), pi: [0.9, 0.2], pd: [-0.3, 0.3] }, cara: "grita", boca: 0.9 }); yo.objeto.rotation.x = 1.3 * Math.min(1, w * 1.4); E.sombraEn([0, 0, 36], 40);
    k.camara(E, { pos: [8 - 3 * u, 2 + u, 48 + 5 * u], mira: [0, 4.6 - 1.5 * u, 33 + 7 * u], fov: 58, giro: 0.15 - 0.1 * u }, { t, mano: 0.6, golpes: [I], fuerza: 1.2 });
  };
}
