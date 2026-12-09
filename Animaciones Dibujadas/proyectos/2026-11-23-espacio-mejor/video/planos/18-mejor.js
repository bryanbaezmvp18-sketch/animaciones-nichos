import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as re from "../recuerdos.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const SENTADA_FOTO = k.postura("sentada", null, 0, { brazoA: 0.6, codoA: 0.2, brazoB: 0.55, codoB: 0.25, cuello: 0.45, torso: 0.2 });
// «…deja espacio para algo mucho mejor. Amén.» Zoom: un campo que florece al amanecer, desde ella hacia fuera; ella
// de pie, mira arriba. «AMÉN».
export const desde = "deja";
export const entrada = "zoom";
const T0 = f(11).t("deja"), Tesp = f(11).t("espacio"), Tmej = f(11).t("mejor"), Tamen = f(12).t("amen"), FIN = v.duracion;
const P0 = k.postura("de pie"), H = [540, 1580 - k.alturaCadera(P0)];
const cam = (t) => ({ x: 540, y: mz(1180, 1180, su(tr(t, T0, Tmej + 0.4))), z: mz(1.0, 0.72, su(tr(t, T0, Tmej + 0.4))) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = cam(t);
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  co.campo(g, t, su(tr(t, T0, FIN)), tr(t, Tesp - 0.2, Tmej + 1.2));
  const P = k.conVida(k.postura("de pie", "mira arriba", su(tr(t, Tmej - 0.3, Tmej + 0.5))), t, 4);
  k.persona(g, H[0], H[1], P, { t, semilla: 4, triste: 0 });
  g.restore();
  k.palabraAnimada(g, "AMÉN", 540, 700, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, velo: su(tr(t, Tmej, Tamen)) });
}
