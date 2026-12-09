import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Si siento miedo, recuérdame que no estoy solo.» Barrido a una calle de noche: se abraza con miedo; en «recuérdame»
// aparece a su lado la figura de luz; en «solo» ella se calma.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tmie = f(7).t("miedo"), Trec = f(7).t("recuerdame"), Tsol = f(7).t("solo"), Tfin = f(8).inicio;
const cam = (t) => ({ x: mz(440, 520, su(tr(t, Trec, Tsol))), y: 1250, z: mz(1.35, 1.15, su(tr(t, Trec, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), luz = su(tr(t, Trec - 0.2, Trec + 0.5)), calma = su(tr(t, Tsol - 0.3, Tsol + 0.4));
  const tiembla = Math.sin(t * 30) * 0.02 * (1 - calma);
  p.escenaCalle(g, t, c, { hora: 2, gente: [{ P: k.postura("abrazada", "de pie", calma, { torso: tiembla }), x: 440, triste: 1 - calma }], extra(g) {
    g.save(); g.translate(0, -120); p.figuraLuz(g, t, 610, k.postura("de pie", null, 0, { brazoA: -0.9, codoA: -0.4 }), luz); g.restore();
    k.luzCalida(g, 520, p.SUELO - 400, 600, 0.8 * luz);
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
