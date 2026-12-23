import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Fuera de la muralla: la criatura se arrodilla ante el protagonista, le toca la frente y salen brillos dorados.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [100, 700], post: { bloom: 0.7, vineta: 0.45 } });
  m.ciudad(E, { noche: true, gente: 0 });
  const yo = k.personaje(E, m.ROPA.prota);
  const h = m.criatura(E);
  const H = v.t("hermano"), R = v.t("recuerdos");
  const magia = k.particulas(E, "magia", { centro: [0, 5, 100], caja: [4, 3, 4], n: 260, inicio: R - 0.6 });
  const aura = k.aura(E, { centro: [0, 4.8, 100.5], radio: 1.6, color: "#ffd36a" });
  const luz = k.luz(E, { pos: [0, 5.5, 101], color: "#ffd36a", fuerza: 0, alcance: 14 });
  k.luz(E, { pos: [8, 7, 98], color: "#ffb08a", fuerza: 40, alcance: 18 });
  E.sombraEn([0, 0, 100], 24);
  return (t) => {
    const toca = k.entra(k.tramo(t, H, H + 0.8)), brilla = k.tramo(t, R - 0.6, R + 0.5);
    yo.poner({ pos: [0, 0, 100], rumbo: Math.PI, pose: k.poseRespira(t), cara: brilla > 0.2 ? "sorpresa" : "preocupada", parpadeo: brilla > 0.6 ? 0.2 : k.parpadeo(t, 2), mira: [0, 0.6] });
    h.poner({ pos: [0, 0, 92.5], rumbo: 0, arrodilla: 1, brazos: [0.2, 0.3 + 1.25 * toca], abre: [0.15, 0.12 - 0.08 * toca], boca: k.bocaHabla(t, desde + 0.1, H + 0.4, 12) * 0.6, cab: [0, -0.15], ojos: 0.9 + 0.5 * brilla });
    aura.latir(t); aura.scale.multiplyScalar(0.2 + 0.5 * brilla); aura.material.opacity *= brilla;
    luz.intensity = 40 * brilla;
    const u = k.tramo(t, desde - 0.3, hasta + 0.3);
    k.camara(E, { pos: [15 - u * 2, 5.5, 99.5 - u], mira: [0, 4.8, 98.4], fov: 56 }, { t, mano: 0.7 });
  };
}
