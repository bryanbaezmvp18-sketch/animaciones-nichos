import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Recuerdo: llega el alcalde con sus guardias; todo se vuelve gris, las cajas aparecen en las manos y sube la muralla.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "dia", niebla: [160, 900], post: { bloom: 0.4, vineta: 0.5, tinte: ["#ffd08a", 0.1] } });
  const C = m.ciudad(E, { noche: false, gente: 26, muros: true, animo: "quieto" });
  m.conCajas(C.gente);
  const f = v.frase(5), A = f.t("arrebató"), I = f.t("identidad"), X = f.t("experimento");
  const al = k.personaje(E, m.ROPA.alcalde);
  const gs = [-3, 3, -5, 5].map(() => { const g = k.personaje(E, m.ROPA.guardia); g.sostener(m.lanza(), 1, [0, -1.9, 0.3]); return g; });
  for (const g of C.gente.gente) { g.rumbo = Math.atan2(0 - g.pos[0], 16 - g.pos[2]); g.pose = (t) => k.mezPose(k.poseRespira(t + g.fase), k.poseSostiene(1), k.rebote(k.tramo(t, I - 0.1, I + 0.4))); }
  E.sombraEn([0, 0, 10], 40);
  const cam = k.ruta([[desde - 0.3, { pos: [0, 8, 1], mira: [0, 4, 22], fov: 52 }], [I, { pos: [0, 11, -5], mira: [0, 3, 16], fov: 54 }], [hasta + 0.3, { pos: [0, 75, -40], mira: [0, 10, 40], fov: 58 }]]);
  return (t) => {
    const gris = k.suave(k.tramo(t, A, X));
    E.cieloA("nublado", gris);
    E.post.saturacion = 1.08 - 0.75 * gris; E.post.tinte = ["#ffd08a", 0.1 * (1 - gris)];
    const z = 30 - 14 * k.entra(k.tramo(t, desde - 0.3, A + 0.6));
    const anda = t < A + 0.6;
    al.poner({ pos: [0, 0, z], rumbo: Math.PI, pose: anda ? k.poseAnda(t * 8) : k.poseSenala(1, k.tramo(t, I - 0.3, I)), cara: "malvado", parpadeo: k.parpadeo(t, 4) });
    gs.forEach((g, i) => g.poner({ pos: [[-3, 3, -5, 5][i], 0, z + 3 + (i > 1 ? 3 : 0)], rumbo: Math.PI, pose: anda ? k.poseAnda(t * 8 + i) : k.poseSostiene(0.4), cara: "enojado" }));
    const sale = k.rebote(k.tramo(t, I - 0.1, I + 0.4));
    for (const g of C.gente.gente) { g.caja.scale.setScalar(Math.max(0.001, sale)); g.cara = t > A ? "triste" : "feliz"; }
    C.gente.mover(t);
    // la muralla sube del suelo en «experimento»
    const sube = k.entra(k.tramo(t, X - 0.6, X + 0.5));
    for (const s of C.muralla.tramos) s.g.position.y = -m.ALTO_M * 1.15 * (1 - sube);
    k.camara(E, cam(t), { t, golpes: [X + 0.4], fuerza: 0.8, mano: 0.4 });
  };
}
