import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const tenso = (g) => { p.oscuro(g, "#3a1c1c", "#0e0606"); };
const ESP = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.ESPOSA, ...o, t, esc });
const HIJ = (g, t, x, suelo, esc, o) => k.figura(g, x, suelo, { ...p.HIJA, ...o, t, esc });
const GRITA = { izq: [-160, 100], der: [260, 20] };
// «¿Cuántas veces has lastimado a alguien con palabras…» Fotograma 0: en la sala, él grita enojado señalando con la mano; su
// esposa y su hija lo miran asustadas.
export const desde = 0;
const Tlas = f(1).t("lastimado"), Tfin = f(1).t("palabras");
export function dibuja(g, t) {
  tenso(g); k.luzCalida(g, 540, 1000, 800, 0.4);
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, 0, Tfin))) * k.golpeZoom(t, Tlas, 0.05), () => {
    ESP(g, t, 760, 1800, 1.05, { cara: "sorpresa", pose: "manos al pecho", giro: -0.4, semilla: 3 });
    HIJ(g, t, 920, 1830, 0.85, { cara: "preocupada", pose: "se abraza", giro: -0.4, semilla: 4 });
    const s = p.el(g, t, 330, 1800, 1.15, { cara: { enojo: 1, sonrisa: -0.4, abre: 0.5 }, habla: 1, pose: GRITA, giro: 0.45, semilla: 2 });
    p.grito(g, t, s.cabeza[0] + 80, s.cabeza[1] + 30, 0.8);
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
