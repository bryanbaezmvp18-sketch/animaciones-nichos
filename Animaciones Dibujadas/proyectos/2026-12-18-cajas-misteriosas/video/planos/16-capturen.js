// «¡La caja negra ha sido abierta! ¡Capturen al muchacho!» La pantalla de cerca: el alcalde grita y señala; en
// «Capturen» la imagen da un golpe rojo.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(14).inicio;
export const entrada = "zoom";
const F = m.f(14), T0 = F.inicio, Tc = F.t("capturen"), Tfin = m.f(15).inicio;
export const grito = Tc;
export function dibuja(g, t) {
  const golpe = k.pulso(t, Tc + 0.05, 0.12);
  const zoom = 1 + 0.12 * k.tramo(t, T0, Tfin) + 0.06 * golpe;
  const cam = k.mira([0.3 * Math.sin(t * 1.5), 4.9, 6.8 / zoom], [0, 4.7, 0]);
  const cara = m.retrato("alcalde-grande", t, (q) => m.alcalde(q, { cara: "grita", parpadeo: m.parpadeo(t, 5), pose: { ...k.POSE_QUIETA, bd: [t > Tc - 0.1 ? 1.5 : 0.3, -0.2], cab: [0, -0.1 + 0.05 * Math.sin(t * 12)] } }), { cielo: "#5a0a12", cam });
  g.drawImage(cara, 0, 0);
  g.fillStyle = "rgba(255,30,30,0.16)"; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = "rgba(0,0,0,0.18)"; for (let y = 0; y < 1920; y += 6) g.fillRect(0, y, 1080, 2);
  if (golpe > 0.01) { g.fillStyle = `rgba(255,0,0,${0.35 * golpe})`; g.fillRect(0, 0, 1080, 1920); }
  m.acabado(g, t, { bloom: 0.3, vineta: 0.8 });
}
