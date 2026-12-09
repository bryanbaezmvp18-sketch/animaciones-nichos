import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Permíteme descansar, recuperar mis fuerzas» Fundido: duerme en su cama, tranquilo, con zetas que suben; en la mesita, una batería se va llenando.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "fundido";
const T0 = f(10).inicio, Tfin = f(10).t("y");
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.08, 1.0, u(t)), () => {
    p.cuartoNoche(g, t, { lampara: 0.35, cama: false });
    g.fillStyle = "#3a2a36"; k.redondo(g, -60, 1180, 900, 120, 30); g.fill();
    g.fillStyle = "#e8e2f0"; k.redondo(g, 20, 1210, 320, 150, 60); g.fill();
    g.save(); g.translate(190, 1250); g.rotate(-Math.PI / 2 + 0.08);
    p.el(g, t, 0, k.altoCabeza("hombre") * 1.1, 1.1, { cara: { cierra: 1, sonrisa: 0.35 }, pose: "manos al pecho", sombra: false, semilla: 18 });
    g.restore();
    g.fillStyle = "#4a5a8a"; k.redondo(g, 300, 1250, 560, 280, 50); g.fill(); g.fillStyle = "#3a4a76"; g.fillRect(300, 1490, 560, 240);
    g.strokeStyle = "rgba(160,180,230,0.35)"; g.lineWidth = 6; g.beginPath(); g.moveTo(300, 1270); g.quadraticCurveTo(580, 1240, 860, 1280); g.stroke();
    p.zzz(g, t, 330, 1180, 1 - su(tr(t, f(10).t("recuperar") - 0.3, f(10).t("recuperar"))) * 0.4);
    p.bateria(g, 880, 1230, 0.5, su(tr(t, f(10).t("recuperar"), f(10).t("fuerzas") + 0.3)), su(tr(t, f(10).t("recuperar") - 0.3, f(10).t("recuperar"))));
  });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
