import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «todavía tengo la oportunidad.» Barrido: el reloj de la sala sigue andando sobre sus padres, que se miran sentados al
// atardecer; la cámara se aleja despacio.
export const desde = (vv) => vv.frase(8).t("todavia");
export const entrada = "barrido";
const T0 = f(8).t("todavia"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1100, mz(1.2, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.2 });
    p.reloj(g, t * 3, 540, 760, 200, 3);
    Q(g, t, p.PAPA, 380, 1820, 0.95, { postura: "sentada", cara: "paz", pose: "abajo", giro: 0.4, semilla: 4 });
    Q(g, t, p.MAMI, 700, 1820, 0.92, { postura: "sentada", cara: "paz", pose: "abajo", giro: -0.4, semilla: 5 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
