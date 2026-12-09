import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Sé que tienes miedo… miedo…» Barrido al primer plano: se abraza a sí misma; en el segundo «miedo» se le caen las
// lágrimas.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tmie = f(2).t("miedo"), Tm2 = f(2).t("de"), Tfin = f(2).t("fracasar");
export function dibuja(g, t) {
  noche(g, t, { x: 400, y: 1000, z: 1.3 });
  g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(0, 0, 1080, 1920);
  const z = mz(1.0, 1.1, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
  p.ella(g, t, 540, 920, 2.7, { cara: k.expresion("preocupada", "llora", su(tr(t, Tmie, Tm2))), pose: k.poseFrente("abajo", "se abraza", su(tr(t, T0, T0 + 0.6))), giro: -0.15, semilla: 3 });
  g.restore();
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
