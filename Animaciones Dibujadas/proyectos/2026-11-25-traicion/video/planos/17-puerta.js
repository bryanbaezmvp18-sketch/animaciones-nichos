import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const sepia = (g, a = 0.5) => { g.save(); g.globalCompositeOperation = "color"; g.fillStyle = `rgba(170,120,60,${a})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };
// «…ni volver a permitir que te lastimen.» Barrido: cierra la puerta; fuera queda la sombra de quien la lastimó.
export const desde = (vv) => vv.frase(11).t("ni");
export const entrada = "barrido";
const T0 = f(11).t("ni"), Tper = f(11).t("permitir"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#3a2418", "#100a06");
  k.luzCalida(g, 300, 1100, 800, 0.8);
  zoomEn(g, 540, 1300, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const cierra = su(tr(t, Tper - 0.2, Tper + 0.6));
    // fuera, en la oscuridad, la sombra
    g.fillStyle = "#06050a"; g.fillRect(560, 900, 360, 900);
    g.save(); g.beginPath(); g.rect(560, 900, 360, 900); g.clip(); g.globalAlpha = 0.9; p.amiga(g, t, 740, 1820, 1.0, { ropa: p.SOMBRA_R, cara: { cierra: 1 }, semilla: 3 }); g.restore();
    // la puerta que se cierra (de abierta a cerrada)
    pu.puerta(g, 740, 1800, 360, 900, { abre: 1 - cierra, luz: 0, t, trasera: true });
    g.fillStyle = "#4a2e1e"; g.fillRect(540, 880, 22, 940); g.fillRect(918, 880, 22, 940); g.fillRect(540, 880, 400, 22);
    p.ellaPie(g, t, 330, 1820, 1.15, { cara: { enojo: 0.3, sonrisa: 0.1 }, pose: k.poseFrente("abajo", "mano extendida", su(tr(t, T0, Tper))), giro: 0.5, semilla: 2 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
