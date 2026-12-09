import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Porque lo que otros rompieron en ti, con la ayuda de Dios, puede volver a florecer. Amén.» Zoom: de cerca, el
// corazón dorado en su pecho; brotan flores de luz de sus grietas; la cámara se aleja: ella de pie en un campo que
// florece al amanecer, mirando arriba. «AMÉN».
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "zoom";
const T0 = f(9).inicio, Trom = f(9).t("rompieron"), Tdios = f(9).t("dios"), Tflo = f(9).t("florecer"), Tamen = f(10).t("amen"), FIN = v.duracion;
const P0 = k.postura("de pie"), H = [540, 1580 - k.alturaCadera(P0) * 1.0];
const med = k.persona(k.lienzo(4, 4).getContext("2d"), H[0], H[1], P0, { sombra: false });
const lz = Math.log;
const cx = cl([[T0, med.pecho[0]], [Tdios, med.pecho[0]], [Tflo + 0.3, 540]]), cy = cl([[T0, med.pecho[1]], [Tdios, med.pecho[1]], [Tflo + 0.3, 1180], [FIN, 1170]]);
const cz = cl([[T0, lz(5.5)], [Tdios, lz(4.2)], [Tflo + 0.3, lz(0.72)], [FIN, lz(0.7)]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: Math.exp(cz(t)) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = cam(t);
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  p.campo(g, t, su(tr(t, Tdios - 0.5, FIN)), tr(t, Tdios, Tflo + 1.2));
  const P = k.conVida(k.postura("de pie", "mira arriba", su(tr(t, Tflo - 0.3, Tflo + 0.6))), t, 4);
  const s = k.persona(g, H[0], H[1], P, { t, semilla: 4, triste: 1 - su(tr(t, Tdios, Tflo)) });
  p.corazon(g, t, s.pecho[0] + 6, s.pecho[1] - 10, 30, { grietas: 1, oro: 1, brillo: 1, flores: tr(t, Trom, Tdios + 0.6) });
  g.restore();
  k.palabraAnimada(g, "AMÉN", 540, 700, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, velo: su(tr(t, Tdios, Tflo)) });
}
