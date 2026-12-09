import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Calma mi mente, tranquiliza mi corazón» Barrido vertical: su cara de cerca; las nubes de pensamientos se apagan una a una, se le relaja la cara y en su pecho se enciende un corazón de luz.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido-v";
const T0 = f(4).inicio, Tfin = f(4).t("y");
export function dibuja(g, t) {
  p.cuartoNoche(g, t, { cama: false });
  const calma = su(tr(t, f(4).t("calma"), f(4).t("mente") + 0.5));
  const s = p.el(g, t, 540, 1260 + k.altoCabeza("hombre") * 2.2 - 340, 2.2, { cara: k.expresion("preocupada", "paz", calma), pose: k.poseFrente("abajo", "mano al pecho", su(tr(t, f(4).t("tranquiliza"), f(4).t("corazon")))), semilla: 7 });
  p.pensamientos(g, t, s.cabeza[0], s.cabeza[1] - 120, 1 - calma, ["pregunta", "reloj", "dinero", "casa"], { oscuro: 1, radio: 380 });
  p.corazonLuz(g, s.pecho[0] + 40, s.pecho[1] + 60, 110 * su(tr(t, f(4).t("corazon") - 0.2, f(4).t("corazon") + 0.3)), { al: su(tr(t, f(4).t("corazon") - 0.2, f(4).t("corazon") + 0.3)) });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.3 });
}
