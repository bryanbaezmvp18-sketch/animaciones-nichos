import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano de noche: una luz enorme barre la calle desde arriba tres veces (huss, huss, huss); el protagonista
// duda y sonríe con picardía en «¿qué podría salir mal?».
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "noche", niebla: [120, 900], post: { bloom: 0.7, vineta: 0.5 } });
  const B = m.barrio(E, { noche: true, gente: 0 });
  m.despejar(B, (x, z) => x > 2 && x < 10 && z > 12 && z < 40);
  const yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [7, 6, 22], color: "#ffd9a0", fuerza: 22, alcance: 18 });
  const f = v.frase(6), Q = v.frase(7).inicio;
  const golpes = [f.inicio, f.inicio + 0.64, f.inicio + 1.32]; // los tres «huss»
  const barre = k.foco(E, { pos: [0, 140, 26], mira: [0, 0, 26], color: "#dff4ff", fuerza: 0, angulo: 0.09, alcance: 400, sombra: true });
  E.sombraEn([5, 0, 26], 20);
  return (t) => {
    // cada «huss», la luz cruza la calle de un lado a otro
    let x = -60, on = 0;
    golpes.forEach((g0, i) => { const u = k.tramo(t, g0 - 0.15, g0 + 0.45); if (u > 0 && u < 1) { x = (i % 2 ? 1 : -1) * (-50 + 100 * k.suave(u)); on = Math.sin(Math.PI * u); } });
    barre.target.position.set(x, 0, 26); barre.intensity = 60000 * on;
    const pic = k.entra(k.tramo(t, Q - 0.1, Q + 0.4));
    const sobresalto = golpes.reduce((a, g0) => a + k.pulso(t, g0 - 0.05, 0.35), 0);
    yo.poner({ pos: [5.4, 0, 26], rumbo: Math.PI, pose: { ...k.mezPose(k.POSE_QUIETA, k.poseCruzado(), pic), cab: [0.1 * Math.sin(t * 3) * (1 - pic), 0.25 - 0.1 * sobresalto - 0.15 * pic, 0.12 * pic] }, cara: pic > 0.3 ? "sonrisa" : "sospecha", mira: [0.6 * Math.sin(t * 4) * (1 - pic), 0.6 + 0.3 * pic], parpadeo: k.parpadeo(t, 6) });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [6.2 - 0.4 * u, 4.4, 21.4 + 0.8 * u], mira: [5.4, 4.1, 26], fov: 44 }, { t, golpes, fuerza: 0.12, mano: 0.4 });
  };
}
