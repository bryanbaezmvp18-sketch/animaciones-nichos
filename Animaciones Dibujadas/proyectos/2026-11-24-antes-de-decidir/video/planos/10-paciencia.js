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
// «…paciencia para esperar» Barrido: sentada en el suelo junto a una maceta; el brote crece despacio.
export const desde = (vv) => vv.frase(6).t("paciencia") - 0.1;
export const entrada = "barrido";
const T0 = f(6).t("paciencia") - 0.1, Tfin = f(6).t("valentia");
export function dibuja(g, t) {
  vacio(g, 0.6, ["#100c0c", "#2a1c14"]);
  const s = mz(1.2, 1.3, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1400); g.scale(s, s); g.translate(-540, -1400);
  const P = k.conVida(k.postura("en el suelo", null, 0, { cuello: 0.2 }), t, 4);
  k.persona(g, 380, 1650 - k.alturaCadera(P) + 10, P, { t, triste: 0 });
  p.maceta(g, t, 700, 1650, su(tr(t, T0, Tfin + 0.2)));
  g.restore();
  m.acabado(g, t, { bloom: 0.45 });
}
