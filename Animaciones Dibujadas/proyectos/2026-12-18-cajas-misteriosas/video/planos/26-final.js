// «Contenía la oportunidad de cambiar el de todos.» Con la llave en alto, la cámara se aleja y sube hasta enseñar la
// sala entera con todas las ciudades; en «todos» las ciudades se encienden doradas; fundido a negro.
import * as k from "#kit";
import * as m from "../mundo.js";
import { v } from "#voz";
export const desde = (vv) => vv.frase(23).inicio;
export const entrada = "zoom";
const F = m.f(23), T0 = F.inicio, Tc = F.t("cambiar"), Tt = F.t("todos"), Tfin = v.duracion;
export const final = Tt;
const L = m.sala({ detalle: 3 });
const cam = k.ruta([[T0, { pos: [1.5, 6, 10], mira: [0, 5, 0] }], [Tt, { pos: [25, 60, 70], mira: [0, 5, -40] }], [Tfin, { pos: [40, 110, 110], mira: [0, 0, -80] }]]);
export function dibuja(g, t) {
  const l = L.slice();
  m.prota(l, { pos: [0, 0, 0], cara: "decidido", parpadeo: m.parpadeo(t, 8), pose: { ...k.POSE_QUIETA, bd: [2.9, -0.1] } });
  m.llave(l, { pos: [1.5, 8.4, 0.3], M: k.rotZ(0.1), tam: 0.9 });
  const c = cam(t);
  const oro = k.tramo(t, Tt - 0.1, Tt + 0.8);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.sala, suelo: { y: 0, color: "#0b111c", rejilla: 10, colorRejilla: `rgba(${oro > 0 ? "255,200,90" : "60,160,255"},0.25)`, radioRejilla: 260 }, niebla: [150, 500] });
  m.brilloEn(g, c, [1.5, 8.4, 0.3], 3, "255,210,110", 0.9);
  m.MESAS.forEach(([x, , z], i) => m.brilloEn(g, c, [x, 5, z], 22, oro > 0 ? "255,200,90" : "60,170,255", 0.25 + 0.4 * oro * k.tramo(t, Tt + i * 0.01, Tt + 0.3 + i * 0.01)));
  m.acabado(g, t, { bloom: 0.5, vineta: 0.7 });
  const negro = k.tramo(t, Tfin - 0.6, Tfin - 0.05);
  if (negro > 0) { g.fillStyle = `rgba(0,0,0,${negro})`; g.fillRect(0, 0, 1080, 1920); }
}
