// «...y las enormes murallas comenzaron a derrumbarse.» Desde el aire: la muralla gigante que rodea la ciudad se parte
// y sus bloques caen, uno tras otro, levantando polvo.
import * as k from "#kit";
import * as m from "../mundo.js";
export const desde = (v) => v.frase(7).t("murallas");
export const entrada = "barrido-v";
const F = m.f(7), T0 = F.t("murallas"), Tc = F.t("comenzaron");
export const derrumbe = Tc;
const C = m.ciudad({ semilla: 3, radio: 6 });
export function dibuja(g, t) {
  const l = C.cajas.slice();
  m.muralla360(l, t, Tc - 0.2);
  const tiembla = t > Tc ? 0.6 * Math.sin(t * 50) * Math.max(0, 1 - (t - Tc) * 0.5) : 0;
  const c = k.mira([tiembla, 70, 40], [0, 45, 270]);
  k.pinta3d(g, c, l, { cielo: k.CIELOS.dia, suelo: { y: 0, color: "#7f9a6c" }, niebla: [300, 1500] });
  if (t > Tc) k.atmosfera(g, t, 0, 0, { n: 70, color: "220,200,170", al: Math.min(1, (t - Tc) * 2), sube: 30, semilla: 9 });
  m.acabado(g, t);
}
export const desenfoque = (t) => (t > Tc ? 0.4 : 0);
