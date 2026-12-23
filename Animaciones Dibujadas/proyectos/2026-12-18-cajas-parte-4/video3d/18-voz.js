import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El hermano, ya humano, de pie a contraluz del amanecer con brillos dorados, sonriendo; los dos lo miran.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "amanecer", sol: [0.5, 0.3, 1], niebla: [160, 1000], post: { bloom: 0.6, umbral: 0.85, vineta: 0.45, calidez: 1 } });
  const C = m.ciudad(E, { noche: false, gente: 18, muros: false, animo: "anima", flores: 1, fuente: false, libre: 14 });
  const yo = k.personaje(E, m.ROPA.prota), madre = k.personaje(E, m.ROPA.madre), her = k.personaje(E, m.ROPA.hermano);
  k.particulas(E, "brillos", { centro: [0, 5, 4], caja: [8, 9, 5], n: 70 });
  const aura = k.aura(E, { centro: [0, 3.2, 4], radio: 3.6, color: "#ffd99a", opacidad: 0.07 });
  k.luz(E, { pos: [0, 6, 2], color: "#ffd8a0", fuerza: 12, alcance: 14 });
  E.sombraEn([0, 0, -1], 16);
  const f = v.frase(18);
  return (t) => {
    aura.latir(t);
    her.poner({ pos: [0, 0, 4], rumbo: Math.PI, pose: k.poseHabla(t, 0.6), cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.fin, 13), parpadeo: k.parpadeo(t, 3) });
    yo.poner({ pos: [-2.4, 0, -4.4], rumbo: -0.1, pose: k.poseRespira(t), cara: "sorpresa" });
    madre.poner({ pos: [2.8, 0, -5.6], rumbo: 0.15, pose: k.poseRespira(t + 1), cara: "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [0.4, 5.6 + 0.3 * u, -11 + 4 * u], mira: [0, 4.6, 4], fov: 50 }, { t, mano: 0.4 });
  };
}
