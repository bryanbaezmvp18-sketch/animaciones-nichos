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
// «…oportunidades y sueños que creíamos que eran para siempre.» Barrido a la mesa: en «oportunidades» cae el sello
// «RECHAZADO» sobre la carta; en «sueños» se dibuja encima la casa soñada, hecha de luz, y en «siempre» se deshace.
export const desde = "oportunidades";
export const entrada = "barrido";
const T0 = f(2).t("oportunidades"), Tsue = f(2).t("suenos"), Tsie = f(2).t("siempre"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  const mg = g.createLinearGradient(0, 0, 0, 1920); mg.addColorStop(0, "#0c0908"); mg.addColorStop(0.55, "#1b130d"); mg.addColorStop(1, "#0a0705");
  g.fillStyle = mg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.5; g.drawImage(k.manchas, 0, 0, 1080, 1920); g.restore();
  k.luzCalida(g, 540, 1250, 900, 1);
  const z = mz(1.0, 1.06, su(tr(t, T0, Tfin))) * k.golpeZoom(t, T0 + 0.3, 0.05);
  g.save(); g.translate(540, 1200); g.scale(z, z); g.translate(-540, -1200);
  pu.carta(g, t, 540, 1330, 0.7, { sello: tr(t, T0 + 0.05, T0 + 0.3) });
  re.casaSueno(g, t, 540, 860, 170, su(tr(t, Tsue - 0.3, Tsue + 0.6)), su(tr(t, Tsie, Tsie + 0.6)));
  g.restore();
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
