import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const SENT = { musloA: 1.5, rodillaA: -1.45, musloB: 1.45, rodillaB: -1.4 };
const ORANDO_SENTADA = k.postura("sentada", null, 0, { brazoA: 0.45, codoA: 1.75, brazoB: 0.4, codoB: 1.7, cuello: 0.1 });
const vacio = (g, luz = 0, col = ["#07070c", "#141018"]) => { const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, col[0]); bg.addColorStop(1, col[1]); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "#0c0a0c"; g.fillRect(0, 1650, 1080, 270); if (luz > 0) { k.luzCalida(g, 540, 1300, 900, luz); } };
// «Recuerda: una decisión tomada con fe, sabiduría y tranquilidad puede cambiar tu historia.» Zoom al escritorio: firma
// tranquila; aparecen «FE», «SABIDURÍA» y «TRANQUILIDAD»; en «historia» el papel brilla de oro.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "zoom";
const T0 = f(8).inicio, Tdec = f(8).t("decision"), Tfe = f(8).t("fe"), Tsab = f(8).t("sabiduria"), Ttra = f(8).t("tranquilidad"), This = f(8).t("historia"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  const c = { x: mz(600, 660, su(tr(t, T0, Tfin))), y: mz(1140, 1180, su(tr(t, T0, Tfin))), z: mz(1.1, 1.35, su(tr(t, T0, Tfin))) };
  p.escritorio(g, t, m.conGolpe(c, k.golpeZoom(t, This, 0.05)), { P: k.postura("sentada", "sostiene algo", 0.8, { torso: 0.1 }), pluma: { baja: 1 }, firma: tr(t, Tdec, Ttra + 0.6), papelOro: su(tr(t, This - 0.1, This + 0.5)), triste: 0 });
  k.palabraAnimada(g, "FE", 540, 580, t, Tfe - 0.05, { tam: 96 });
  k.palabraAnimada(g, "SABIDURÍA", 540, 680, t, Tsab - 0.05, { tam: 84 });
  k.palabraAnimada(g, "TRANQUILIDAD", 540, 770, t, Ttra - 0.05, { tam: 74 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 + 0.3 * su(tr(t, This, Tfin)) });
}
