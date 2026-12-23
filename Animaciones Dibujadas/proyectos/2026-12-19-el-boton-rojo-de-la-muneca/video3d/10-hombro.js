import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Feliz con su helado en la plaza congelada; en «tocó», una mano negra le toca el hombro y se asusta.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 26, semilla: 8, libre: 14 });
  P.gente.mover(16.08);
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo);
  const hel = m.helado(); yo.sostener(hel, 1, [0, -2.1, 0.4]);
  const hn = k.personaje(E, m.ROPA.negro); m.lentesNegros(hn);
  const To = v.frase(12).t("tocó"), Al = v.frase(12).t("alguien");
  E.sombraEn([0, 0, 0], 20);
  return (t) => {
    b.poner({ brillo: 1 });
    const susto = k.entra(k.tramo(t, To, To + 0.15));
    yo.poner({ pos: [0, 0, 0], rumbo: 0, pose: { ...k.POSE_QUIETA, bd: [1.1 + 0.5 * Math.max(0, Math.sin(t * 3)) * (1 - susto), 0.1], bi: [0.2 * susto, 0.4 * susto], salto: 0.5 * k.pulso(t, To, 0.3) }, cara: susto > 0.3 ? "susto" : "feliz", parpadeo: k.parpadeo(t, 3) });
    const hombro = yo.donde("cabeza"); // la mano baja al hombro izquierdo (detrás)
    const llega = k.suave(k.tramo(t, Al, To));
    m.manoEn(hn, [hombro[0] - 1.45, 0, hombro[2] + 0.25], { rumbo: 0.15, pose: { bd: [0.4 + 1.42 * llega, -0.2] }, cara: "normal" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-0.6, 4.8, 9.5 - 2 * u - susto], mira: [-0.9, 3.9, -1], fov: 46 }, { t, golpes: [To], fuerza: 0.3, mano: 0.3 });
  };
}
