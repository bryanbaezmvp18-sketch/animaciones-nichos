import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Recuerdo de noche: la madre guarda la llave dorada en la caja negra junto a la cama del bebé y la cierra.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "interior", fondo: "#120d14", niebla: false, post: { bloom: 0.8, vineta: 0.6, tinte: ["#ffcf8a", 0.1] } });
  E.hemi.intensity = 0.35; E.sol.intensity = 0.25;
  E.pon(k.cuarto({ ancho: 18, fondo: 14, alto: 9, pared: "#5a4a6a", noche: true }));
  E.pon(k.cama({ pos: [-4.5, 0, -2], cobija: "#c99a3a" }));
  E.pon(k.lampara({ pos: [5.5, 0, -5] }));
  E.pon(k.estante({ pos: [7.8, 0, 0], rumbo: -Math.PI / 2 }));
  const bebe = k.personaje(E, k.ROPAS.bebe, { esc: 0.42 });
  bebe.poner({ pos: [-4.5, 2.1, -1.6], rumbo: 0, tumbado: 1, cara: "dormido" });
  const madre = k.personaje(E, m.ROPA.madre);
  const caja = k.cajaMisterio({ material: "negra", lado: 1.6, pos: [0.4, 0, 3.4] }); E.pon(caja);
  const llave = k.llave({ esc: 0.9, brillo: 1.2 });
  madre.sostener(llave, 1, [0, -2.1, 0.5]);
  const brillo = k.luz(E, { pos: [0.4, 2.2, 3.4], color: "#ffcf6a", fuerza: 30, alcance: 10 });
  const destellos = k.particulas(E, "brillos", { centro: [0.4, 2, 3.4], caja: [2, 2, 2], n: 60, inicio: desde - 0.5, fin: v.frase(6).t("caja") + 0.3 });
  E.sombraEn([0, 0, 2], 12);
  const f = v.frase(6), L = f.t("llave"), D = f.t("destruir"), Cj = f.t("caja");
  return (t) => {
    const mete = k.entra(k.tramo(t, L + 0.2, D + 0.3)), cierra = k.suave(k.tramo(t, Cj - 0.3, Cj + 0.3));
    madre.poner({ pos: [0.4, 0, 6.2], rumbo: Math.PI, pose: k.mezPose(k.poseRodillas(1), { ...k.poseRodillas(1), bd: [0.9 + 0.5 * (1 - mete), -0.1] }, 1), cara: cierra > 0.5 ? "triste" : "preocupada", parpadeo: k.parpadeo(t, 6), mira: [0, -0.8] });
    llave.visible = mete < 0.95;
    caja.abrir(1 - cierra);
    brillo.intensity = 30 * (1 - 0.85 * cierra) * (0.85 + 0.15 * Math.sin(t * 6));
    const u = k.tramo(t, desde - 0.3, hasta + 0.3);
    k.camara(E, { pos: [-3.2 + u * 1.5, 6.8 - u * 1.0, -1.5 + u * 1.2], mira: [0, 2.3, 4.8], fov: 54 }, { t, mano: 0.5 });
  };
}
