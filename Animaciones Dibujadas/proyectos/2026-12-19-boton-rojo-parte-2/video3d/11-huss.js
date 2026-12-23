import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él frente al botón, decidido: la mano se acerca con cada «huss».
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
  const f = v.frase(11), hs = [f.t("Huss"), f.t("Huss") + 0.4, f.t("Huss") + 0.8];
  return (t) => {
    let a = 0; hs.forEach((h, i) => { a = Math.max(a, (0.3 + 0.18 * i) * k.suave(k.tramo(t, h, h + 0.15)) - 0.12 * k.tramo(t, h + 0.15, h + 0.35)); });
    pon(t, Math.min(0.75, a), 0, t > f.t("Esta") ? "decidido" : "sospecha");
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-3.2 + 0.8 * u, 5.6, 6.5 - 1.5 * u], mira: [0.3, 4.3, 1.2], fov: 46 }, { t, mano: 0.3 });
  };
}
