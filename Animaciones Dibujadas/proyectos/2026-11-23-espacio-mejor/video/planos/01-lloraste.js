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
// «¿Y si eso que tanto lloraste por perder…» Fotograma 0: la cámara entra deprisa hasta ella, sentada en la cama,
// llorando con una foto en las manos; una lágrima cae sobre el cristal.
export const desde = 0;
const Tllo = f(1).t("lloraste"), Ten = f(1).t("en");
const S = co.medidas(SENTADA_FOTO), lz = Math.log;
const cx = cl([[0, 560], [1.0, S.manoA[0] - 40], [Ten, S.manoA[0] - 40]]), cy = cl([[0, 1100], [1.0, S.manoA[1] - 110], [Ten, S.manoA[1] - 100]]), cz = cl([[0, lz(0.85)], [1.0, lz(2.1)], [Ten, lz(2.25)]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: Math.exp(cz(t)) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = cam(t);
  co.escenaCuarto(g, t, c, { P: SENTADA_FOTO, luna: 0.55, oscuro: 0.1, extra(g, s) {
    re.foto(g, s.manoA[0] + 20, s.manoA[1] - 60, 0.55, 0.12);
    const u = tr(t, Tllo, Tllo + 0.6);
    if (u > 0 && u < 1) { const x = mz(s.ojo[0], s.manoA[0] + 30, u), y = mz(s.ojo[1] + 12, s.manoA[1] - 70, u * u); g.fillStyle = "rgba(215,232,250,0.95)"; g.beginPath(); g.ellipse(x, y, 5, 8, 0, 0, Math.PI * 2); g.fill(); k.brillo(g, x, y, 30, "200,225,255", 0.7); }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4 });
}
