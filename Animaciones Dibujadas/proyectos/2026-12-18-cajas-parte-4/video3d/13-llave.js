import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde abajo: el protagonista se levanta llorando y alza la llave dorada, que se enciende con un brillo enorme.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [120, 800], post: { bloom: 1.0, umbral: 0.75, vineta: 0.5 } });
  m.ciudad(E, { noche: true, gente: 0 });
  const yo = k.personaje(E, m.ROPA.prota), h = m.criatura(E);
  const llave = k.llave({ esc: 0.9, brillo: 1.5 }); yo.sostener(llave, 1, [0, -2.2, 0.2]);
  const f = v.frase(13), Lv = f.t("levanté"), D = f.t("dorada");
  const P = [-4.6, 0, 104];
  k.particulas(E, "magia", { centro: [P[0], 9, P[2]], caja: [5, 5, 5], n: 260, inicio: D - 0.3 });
  k.particulas(E, "brillos", { centro: [P[0], 6, P[2]], caja: [10, 8, 10], n: 120, inicio: Lv });
  const aura = k.aura(E, { centro: [P[0], 10.4, P[2]], radio: 1.2, color: "#ffd36a" });
  const haz = k.haz(E, { centro: [P[0], 8, P[2]], radio: 0.5, alto: 300, color: "#ffe39a", opacidad: 0 });
  const luz = k.luz(E, { pos: [P[0], 10, P[2] + 1], color: "#ffd36a", fuerza: 0, alcance: 40 });
  E.sombraEn([P[0], 0, P[2]], 14);
  return (t) => {
    const sube = k.entra(k.tramo(t, desde, Lv - 0.1)), alza = k.entra(k.tramo(t, Lv - 0.1, Lv + 0.4)), luzU = k.entra(k.tramo(t, D - 0.2, D + 0.4));
    h.poner({ pos: [0, 0, 95], rumbo: Math.PI, tumbado: 1, abre: [1.3, 0.3], ojos: 0.3 });
    yo.poner({ pos: P, rumbo: 0.15, pose: k.mezPose(k.mezPose(k.poseRodillas(1), k.POSE_QUIETA, sube), k.poseLevanta(1), alza), cara: luzU > 0.3 ? "decidido" : "llora", parpadeo: k.parpadeo(t, 8) });
    aura.latir(t); aura.scale.multiplyScalar(0.2 + 2.5 * luzU); aura.material.opacity *= luzU;
    haz.material.opacity = 0.5 * luzU;
    luz.intensity = 260 * luzU;
    const u = k.tramo(t, desde - 0.3, hasta + 0.3);
    k.camara(E, { pos: [P[0] + 3.5 - 1.5 * u, 1.0 + 0.4 * u, P[2] + 9.5 - 2 * u], mira: [P[0], 5.5 + 3 * alza, P[2]], fov: 56 }, { t, golpes: [D], fuerza: 0.3, mano: 0.6 });
  };
}
