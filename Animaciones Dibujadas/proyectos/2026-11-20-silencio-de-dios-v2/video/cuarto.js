// La escena del cuarto, para todos los planos que pasan en él: la ventana, el reloj, la vela y la persona arrodillada
// (con el esqueleto del kit: respira y parpadea). Cada plano pone su cámara y su momento.
import * as k from "#kit";
import * as m from "./mundo.js";

const { suave: su, tramo: tr } = k;
export const SUELO = 1640, HX = 455;
const medir = k.lienzo(4, 4).getContext("2d");

export const cadera = (P) => [HX, SUELO - k.alturaCadera(P)];
// dónde quedan las cosas de la persona en esa postura (sin dibujar)
export function medidas(P) { const [x, y] = cadera(P); return k.persona(medir, x, y, P, { sombra: false }); }

// c: { x, y, z } la cámara. o: lo que pasa.
//   P: la postura; triste; rezando (las manos juntas); largo y llama: la vela; reloj: horas que han pasado;
//   oscuro (0..1): la vela apagada; luzMano, revela: la luz que nace y la mano enorme; humo: cuándo se apagó;
//   lagrima: { u (0..1), de, a } una lágrima que cae; extra(g, s): algo más, en coordenadas del cuarto.
export function escenaCuarto(g, t, c, o = {}) {
  const P = k.conVida(o.P || k.postura("arrodillada"), t, 2);
  const { largo = 1, llama = 1, oscuro = 0, luzMano = 0, revela = 0, reloj = 0, triste = 0.6, rezando = true } = o;
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  m.cuarto(g, t, { reloj });
  const persona = () => {
    const [x, y] = cadera(P);
    const s = k.persona(g, x, y, P, { t, semilla: 2, triste });
    if (rezando) m.manosJuntas(g, s.manoA[0] + 8, s.manoA[1] + 6, 0.95);
    return s;
  };
  const s = persona();
  m.vela(g, t, m.VELA[0], m.VELA[1], 1, largo, 0);
  if (o.lagrima && o.lagrima.u > 0 && o.lagrima.u < 1) {
    const { u, de, a } = o.lagrima, x = de[0] + (a[0] - de[0]) * u, y = de[1] + (a[1] - de[1]) * u * u;
    g.fillStyle = "rgba(215,232,250,0.95)"; g.beginPath(); g.ellipse(x, y, 6, 9, 0, 0, Math.PI * 2); g.fill();
    k.brillo(g, x, y, 36, "200,225,255", 0.7);
  }
  if (oscuro > 0) { g.fillStyle = `rgba(4,3,3,${oscuro * (1 - 0.6 * luzMano)})`; g.fillRect(-2000, -2000, 5000, 6000); }
  if (llama > 0.01) m.vela(g, t, m.VELA[0], m.VELA[1], 1, largo, llama);
  if (o.humo !== undefined) m.humo(g, t, o.humo, m.VELA[0], m.VELA[1] - (40 + 140 * largo) - 14, 1.2);
  if (luzMano > 0) {
    k.luzCalida(g, s.cabeza[0] + 60, s.cabeza[1] - 120, 700 + 900 * revela, 0.8 * luzMano);
    k.brillo(g, s.cabeza[0] + 60, s.cabeza[1] - 160, 260, "255,226,170", 0.6 * luzMano * (1 - revela));
    m.manoLuz(g, HX + 40, SUELO - 330, 3.4, -0.06, revela);
    g.save(); g.globalAlpha = su(luzMano); persona(); g.restore();
  }
  if (o.extra) o.extra(g, s);
  g.restore();
  return s;
}
