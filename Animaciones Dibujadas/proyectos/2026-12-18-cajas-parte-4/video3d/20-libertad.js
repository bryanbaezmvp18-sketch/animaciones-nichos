import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cámara sube desde el abrazo de los tres sobre la plaza libre al amanecer: la gente celebra con confeti, sin
// murallas ni cajas, hasta ver el mundo entero con sus ciudades libres.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "amanecer", niebla: [300, 2400], lejos: 6000, post: { bloom: 0.6, vineta: 0.4, calidez: 1 } });
  const C = m.ciudad(E, { noche: false, gente: 34, muros: false, animo: "anima", flores: 2, fuente: false, libre: 9 });
  [[-560, -420, 1.3], [600, -330, 1.1], [-680, 240, 1.2], [460, 520, 1.0], [40, -760, 1.4]].forEach(([x, z, e], i) => { const L = m.ciudadLejana(E, { pos: [x, 0, z], esc: e, semilla: i + 2 }); L.hundir(1); });
  const yo = k.personaje(E, m.ROPA.prota), madre = k.personaje(E, m.ROPA.madre), her = k.personaje(E, m.ROPA.hermano);
  k.particulas(E, "confeti", { centro: [0, 14, 6], caja: [50, 24, 50], n: 600 });
  k.particulas(E, "brillos", { centro: [0, 8, 6], caja: [40, 14, 40], n: 160 });
  E.sombraEn([0, 0, 6], 40);
  const Li = v.frase(20).t("libertad");
  return (t) => {
    const suelta = k.entra(k.tramo(t, Li - 0.3, Li + 0.6));
    yo.poner({ pos: [0, 0, -0.8], rumbo: Math.PI, pose: k.mezPose(k.poseAbraza(1), k.poseBrazosArriba(1, t * 6), suelta), cara: "risa" });
    her.poner({ pos: [0, 0, 0.8], rumbo: 0, pose: k.mezPose(k.poseAbraza(1), k.poseBrazosArriba(1, t * 6 + 1), suelta), cara: "risa" });
    madre.poner({ pos: [1.2, 0, 0], rumbo: -Math.PI / 2, pose: k.mezPose(k.poseAbraza(1), k.poseBrazosArriba(1, t * 6 + 2), suelta), cara: "feliz" });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [5 + 30 * u * u, 6 + 330 * u, 9 + 260 * u * u], mira: [0, 3.5 * (1 - u), -80 * u], fov: 52 + 6 * u }, { t, mano: 0.4 });
  };
}
