import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano: la mano baja y presiona el botón «SALIR DEL JUEGO».
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [90, 400], post: { calidez: 0.2 } });
  E.hemi.intensity = 1.3;
  const S = m.salaPC(E), yo = k.personaje(E, m.ROPA.prota);
  // El pedestal justo debajo de la mano derecha estirada.
  const FIN = { ...k.POSE_QUIETA, bd: [1.25, -0.25], cab: [0, 0.35, 0] };
  yo.poner({ pos: [0, 0, 0], rumbo: 0, pose: FIN }); const h = yo.donde("mano-d");
  const Pd = m.pedestal(E, [h[0], 0, h[2] + 0.1], { alto: h[1] - 1.25 });
  const pon = (t, acerca, hundido, cara) => {
    S.latir(t); Pd.poner({ hundido, brillo: 0.9 + 0.4 * Math.sin(t * 6) });
    yo.poner({ pos: [0, 0, 0], rumbo: 0, pose: { ...FIN, bd: [0.3 + 0.95 * acerca, -0.25 * acerca] }, cara });
  };
  const Pr = v.frase(12).t("presioné");
  return (t) => {
    const a = 0.75 + 0.25 * k.suave(k.tramo(t, desde, Pr));
    pon(t, a, k.tramo(t, Pr, Pr + 0.08), "decidido");
    k.camara(E, { pos: [h[0] + 2.4, h[1] + 1.6, h[2] + 2.6], mira: [h[0], h[1] - 0.6, h[2]], fov: 44 }, { t, mano: 0.3, golpes: [Pr] });
  };
}
