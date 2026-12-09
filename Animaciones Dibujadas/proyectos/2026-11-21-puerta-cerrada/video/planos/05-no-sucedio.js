import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…o algo que tanto pediste simplemente no sucedió.» Zoom: arrodillada ante la puerta cerrada, sus palabras de luz
// suben; en «no» se rompen y caen.
export const desde = (vv) => vv.frase(2).t("o");
export const entrada = "zoom";
const T0 = f(2).t("o"), Tped = f(2).t("pediste"), Tno = f(2).t("no"), Tfin = f(3).inicio;
const P = k.postura("arrodillada");
const H = [300, p.SUELO - k.alturaCadera(P)];
const S = k.persona(k.lienzo(4, 4).getContext("2d"), H[0], H[1], P, { sombra: false });
const PAL = ["por favor", "te lo pido", "lo necesito", "dámelo"].map((texto, i) => ({ texto, t0: T0 + 0.1 + i * 0.35, dx: [-50, 60, -20, 40][i] }));
const cam = (t) => ({ x: mz(400, 420, su(tr(t, T0, Tfin))), y: mz(1150, 1050, su(tr(t, T0, Tfin))), z: mz(1.3, 1.5, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tno, 0.06));
  p.escenaPasillo(g, t, c, { abre: 0, luz: 0.3, gente: [{ P, x: H[0], y: H[1], triste: 1 }], extra(g, ss) {
    m.manosJuntas(g, ss[0].manoA[0] + 8, ss[0].manoA[1] + 6, 0.95);
    for (const w of PAL) {
      const a = t - w.t0;
      if (a <= 0) continue;
      const rompe = Math.max(0, t - Tno - 0.05);
      const ySube = S.manoA[1] - 60 - Math.min(a, Tno + 0.05 - w.t0) * 170;
      const y = ySube + 900 * rompe * rompe, x = S.manoA[0] + w.dx * su(tr(a, 0, 1));
      const al = su(tr(a, 0, 0.35)) * (1 - su(tr(rompe, 0.15, 0.6)));
      if (rompe <= 0) m.palabraLuz(g, w.texto, x, y, 34 / c.z * 1.5, al);
      else { g.save(); g.translate(x, y); g.rotate(rompe * (w.dx > 0 ? 2 : -2)); m.palabraLuz(g, w.texto, 0, 0, 34 / c.z * 1.5, al); g.strokeStyle = `rgba(30,20,15,${al})`; g.lineWidth = 3; g.beginPath(); g.moveTo(-30, -20); g.lineTo(5, 0); g.lineTo(-10, 18); g.stroke(); g.restore(); }
    }
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45 });
}
