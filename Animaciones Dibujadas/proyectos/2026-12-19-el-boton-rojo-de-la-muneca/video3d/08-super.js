import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Entra al supermercado (la cajera congelada) y saca un helado del congelador; se lo come.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { bloom: 0.25 } });
  E.hemi.intensity = 1.4;
  m.supermercado(E);
  k.luz(E, { pos: [0, 9, 14], color: "#ffffff", fuerza: 120, alcance: 40 });
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo);
  const caj = k.personaje(E, m.ROPA.cajera);
  const hel = m.helado(); yo.sostener(hel, 1, [0, -2.1, 0.4]); hel.visible = false;
  const He = v.frase(10).t("helado"), Gr = v.frase(10).t("gratis");
  E.sombraEn([0, 0, 13], 20);
  return (t) => {
    caj.poner({ pos: [9, 0, 16], rumbo: -1.2, pose: { ...k.poseSaluda(1.3), }, cara: "feliz" });
    b.poner({ brillo: 1 });
    const anda = k.suave(k.tramo(t, desde, He - 0.4)), x = -8 + 8 * anda, z = 19 - 3 * anda;
    hel.visible = t > He - 0.15;
    const come = k.pulso(t, Gr, 0.45);
    yo.poner({ pos: [x, 0, z], rumbo: Math.atan2(8, -3) + (Math.PI - Math.atan2(8, -3)) * k.suave(k.tramo(t, He - 0.7, He - 0.25)) + Math.PI * k.suave(k.tramo(t, He + 0.1, He + 0.45)), pose: k.mezPose(k.poseAnda(t * 8), { ...k.POSE_QUIETA, bd: [1.0 + 0.9 * come, 0.1] }, k.suave(k.tramo(t, He - 0.7, He - 0.3))), cara: t > He - 0.2 ? "feliz" : "sonrisa", boca: come * 0.8, parpadeo: k.parpadeo(t, 3) });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [5 - 3 * u, 5.5 - 1 * u, 26 - 3 * u], mira: [x * 0.6, 3.5, 14.5], fov: 50 }, { t, mano: 0.3 });
  };
}
