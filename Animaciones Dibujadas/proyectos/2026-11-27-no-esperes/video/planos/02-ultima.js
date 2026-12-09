import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…fue la última oportunidad que tenías de hacerlo?» Zoom: la mamá se desvanece en polvo de luz y ella se queda sola,
// abrazando el aire.
export const desde = (vv) => vv.frase(1).t("fue");
export const entrada = "zoom";
const T0 = f(1).t("fue"), Topo = f(1).t("oportunidad"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  const va = su(tr(t, Topo - 0.4, Topo + 0.6));
  k.luzCalida(g, 540, 1000, 900, 0.6 * (1 - va));
  zoomEn(g, 540, 1100, mz(1.15, 1.25, su(tr(t, T0, Tfin))), () => {
    p.abrazoLado(g, t, p.ELLA, p.MAMA, 540, 1820, 1.35, { juntos: 1, alB: 1 - va, caraA: k.expresion("paz", "llora", va), caraB: "paz" });
    if (va > 0 && va < 1) { const az = k.azar(5); for (let i = 0; i < 90; i++) g.fillRect(0, 0, 0, 0), k.brillo(g, 720 + (az() - 0.5) * 300, 1000 + az() * 700 - va * 500 * az(), 14, "255,226,170", (1 - va) * az()); }
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
