// «Al descubrir la sala de control,» Entra en la sala gigante de las ciudades en miniatura; la cámara lo sigue de
// espaldas entre las mesas iluminadas.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(2).inicio;
export const entrada = "zoom";
const F = m.f(2), T0 = F.inicio, Tb = F.t("boton");
const L = m.sala({ detalle: 2 });
export function dibuja(g, t) {
  const l = L.slice();
  const z = 40 - 5 * (t - T0);
  m.prota(l, { pos: [15, 0, z], rumbo: Math.PI, pose: k.poseAnda((t - T0) * 9) });
  const c = k.mira([22, 9 + 3 * k.tramo(t, T0, Tb), z + 14], [14, 4, z - 10]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: { y: 0, color: "#0b111c", rejilla: 10, colorRejilla: "rgba(60,160,255,0.25)", radioRejilla: 200 }, niebla: [100, 380] });
  m.MESAS.forEach(([x, , zz]) => m.brilloEn(g, c, [x, 5, zz], 20, "60,170,255", 0.25));
  m.acabado(g, t, { bloom: 0.5, vineta: 0.7 });
}
