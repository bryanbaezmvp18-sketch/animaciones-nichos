// «…y corrí hacia el exterior antes de que las murallas se cerraran.» La puerta gigante de la muralla se está cerrando;
// él corre hacia ella y la cruza justo antes; las hojas se cierran de golpe en «cerraran». La barrera azul sube.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(13).t("exterior");
export const entrada = "zoom";
const T0 = m.f(13).t("exterior"), Tc = m.f(13).t("cerraran"), Tfin = m.f(14).inicio;
export const portazo = Tc + 0.1;
export function dibuja(g, t) {
  const cierra = k.suave(k.tramo(t, T0, Tc + 0.1));
  const l = m.muralla({ abierta: 1 - cierra });
  m.escombros(l, { centro: [-30, 0, 14], n: 10, radio: 6, semilla: 31, tam: 3 }); m.escombros(l, { centro: [34, 0, 10], n: 10, radio: 6, semilla: 32, tam: 3 });
  const u = t - T0;
  if (t < Tc + 0.15) m.prota(l, { pos: [0, 0, -6 + 13 * u], rumbo: 0, cara: "decidido", pose: k.poseCorre(u * 12) });
  else m.prota(l, { pos: [0, 0, 16 + 2 * (t - Tc)], rumbo: 0, cara: "triste", pose: k.poseAnda((t - Tc) * 6) });
  const c = k.ruta([[T0, { pos: [8, 7, 34], mira: [0, 10, 0] }], [Tfin, { pos: [4, 12, 44], mira: [0, 16, 0] }]])(t);
  const golpe = k.pulso(t, portazo, 0.15);
  c.pos && (c.pos[1] += golpe * 0.6);
  k.pinta3d(g, c, l, { cielo: { ...k.CIELOS.noche, horizonte: "#3a1420" }, suelo: { y: 0, color: "#2e2a26" }, niebla: [80, 600], t });
  const p = k.punto3d(c, [0, 13, 0]); if (p) k.brillo(g, p.x, p.y, 900 * (1 - cierra) + 200, "150,215,255", 0.6);
  const q = k.punto3d(c, [0, 120, 0]); if (q) k.brillo(g, q.x, q.y, 1500, "100,190,255", 0.4 * k.tramo(t, Tc, Tfin));
  if (golpe > 0.02) { g.fillStyle = `rgba(255,255,255,${0.2 * golpe})`; g.fillRect(0, 0, 1080, 1920); }
  k.atmosfera(g, t, 0, 0, { n: 40, color: "200,200,220", al: 0.5, sube: 20, semilla: 12 });
  m.acabado(g, t, { bloom: 0.45, vineta: 0.75 });
}
