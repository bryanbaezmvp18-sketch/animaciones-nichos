import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Recuerdo: el pueblo de día sin muralla ni cajas; la gente baila y salta libre.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "dia", niebla: [160, 900], post: { bloom: 0.45, vineta: 0.5, tinte: ["#ffd08a", 0.12], calidez: 1 } });
  const C = m.ciudad(E, { noche: false, gente: 28, muros: false, flores: 1, animo: "mezcla" });
  const L = v.t("libres");
  const madre = k.personaje(E, m.ROPA.madre), nino = k.personaje(E, k.ROPAS.nino, { esc: 0.65 });
  k.particulas(E, "confeti", { centro: [0, 10, 0], caja: [36, 16, 36], inicio: L - 0.4 });
  k.particulas(E, "brillos", { centro: [0, 4, 6], caja: [30, 6, 30], n: 80 });
  E.sombraEn([0, 0, 0], 30);
  const cam = k.ruta([[desde - 0.3, { pos: [0, 30, 46], mira: [0, 2, 0], fov: 54 }], [hasta + 0.3, { pos: [0, 5.5, 21], mira: [0, 3.4, 7], fov: 52 }]]);
  return (t) => {
    for (const g of C.gente.gente) g.animo = t > L - 0.4 ? "anima" : g.animo === "anima" ? "anima" : g.animo;
    C.gente.mover(t);
    const salta = k.tramo(t, L - 0.4, L + 0.2);
    madre.poner({ pos: [-1.5, 0, 8], rumbo: 0.4, pose: salta > 0 ? k.poseBrazosArriba(1, t * 7) : k.poseBaila(t), cara: "risa" });
    nino.poner({ pos: [1, 0, 9], rumbo: -0.3, pose: k.poseCorre(t * 11), cara: "risa" });
    nino.objeto.position.x = 1 + Math.sin(t * 2) * 2.5; nino.objeto.rotation.y = Math.cos(t * 2) > 0 ? Math.PI / 2 : -Math.PI / 2;
    k.camara(E, cam(t), { t, mano: 0.4 });
  };
}
