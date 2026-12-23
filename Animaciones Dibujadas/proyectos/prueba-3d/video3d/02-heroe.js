// Primer plano del protagonista asustado en la plaza; la gente detrás.
import * as k from "kit3d";
import { v } from "voz3d";
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "tarde", niebla: [120, 600], post: { vineta: 0.45 } });
  k.pueblo(E, { semilla: 3, gente: 18, animo: "habla" });
  const yo = k.personaje(E, k.ROPAS.protagonista);
  const caja = k.cajaMisterio({ material: "oro", lado: 1.4 });
  yo.sostener(caja, 1, [0.7, -2.0, 0.9]);
  const d = v.t("destruirla");
  return (t) => {
    const u = k.tramo(t, desde, hasta);
    yo.poner({ pos: [0, 0, 10], rumbo: 0.2, pose: k.mezPose(k.poseSostiene(0.6), k.poseManosCabeza(1), k.entra(k.tramo(t, d - 0.3, d + 0.2))), cara: t < d ? "preocupada" : "susto", parpadeo: k.parpadeo(t, 5), boca: k.bocaHabla(t, desde, d + 0.5) });
    caja.abrir(k.entra(k.tramo(t, d, d + 0.4)));
    k.camara(E, { pos: [-1.5 + u * 0.5, 5.8, 17 - u * 2], mira: [0, 4.6, 10], fov: 42 }, { t, golpes: [d], fuerza: 0.25, mano: 1 });
  };
}
