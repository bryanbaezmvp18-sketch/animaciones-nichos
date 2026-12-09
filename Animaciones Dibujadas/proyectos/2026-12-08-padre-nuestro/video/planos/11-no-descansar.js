import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…y todas esas preocupaciones que no me dejan descansar.» Fundido: de noche en su cama, despierta; las preocupaciones le dan vueltas sobre la cabeza.
export const desde = (vv) => vv.frase(7).t("y");
export const entrada = "fundido";
const T0 = f(7).t("y"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1200, mz(1.0, 1.08, u(t)), () => {
    p.cuartoNoche(g, t, { lampara: 0.8 });
    const s = p.ella(g, t, 340, 1640, 1.15, { postura: "sentada", silla: false, cara: "preocupada", pose: "cara en las manos", semilla: 11 });
    p.pensamientos(g, t, s.cabeza[0] + 60, s.cabeza[1] - 60, tr(t, f(7).t("todas"), f(7).t("descansar")), ["dinero", "reloj", "casa", "pregunta"], { oscuro: 1, radio: 320 });
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
