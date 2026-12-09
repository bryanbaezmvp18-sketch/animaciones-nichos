import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Dios vio cómo te trataron, aunque tú nunca dijiste nada.» Destello en «Dios»: rayos de luz entran por la ventana
// y la cubren; las palabras rojas que le dijeron aparecen quietas en la luz y se apagan, una a una: Él las vio. Ella,
// callada, la mano en el pecho.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tvio = f(4).t("vio"), Ttrat = f(4).t("trataron"), Taunq = f(4).t("aunque"), Tnun = f(4).t("nunca"), Tfin = f(5).inicio;
const cam = (t) => { const u = su(tr(t, T0, Tfin)); return { x: mz(470, 360, u), y: mz(1150, 1080, u), z: mz(1.2, 1.85, u) }; };
const POS = [[-260, -330], [240, -380], [-300, -120], [280, -150], [-200, 80], [220, 60]];
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tvio, 0.06)), luz = su(tr(t, T0 - 0.1, T0 + 0.6));
  const s = p.escenaCuarto(g, t, c, { P: k.postura("encorvada", "sentada", su(tr(t, T0, T0 + 0.8)), { brazoA: -0.35 * su(tr(t, Tnun - 0.3, Tnun + 0.3)), codoA: 1.3 * su(tr(t, Tnun - 0.3, Tnun + 0.3)), cuello: -0.25 * su(tr(t, T0, T0 + 0.8)) }), luna: 0.7, rayos: 1.6 * luz, triste: 0.6, extra(g, s) { k.luzCalida(g, s.cabeza[0] + 80, s.cabeza[1] + 60, 700, 0.75 * luz); } });
  const cxp = 540 + (s.cabeza[0] - c.x) * c.z, cyp = 960 + (s.cabeza[1] - c.y) * c.z;
  p.FILOS.forEach((texto, i) => {
    const t0 = Ttrat - 0.3 + i * 0.08, apaga = su(tr(t, Taunq + i * 0.12, Taunq + 0.5 + i * 0.12));
    const al = su(tr(t, t0, t0 + 0.25)) * (1 - apaga);
    p.palabraFilo(g, texto, Math.max(230, Math.min(850, cxp + 170 + POS[i][0] * 0.75)), Math.max(570, cyp + POS[i][1]), 58, (i % 2 ? 0.08 : -0.08), al);
    if (apaga > 0 && apaga < 1) k.brillo(g, cxp + POS[i][0], Math.max(560, cyp + POS[i][1]), 160, "255,214,150", Math.sin(Math.PI * apaga));
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55, velo: luz });
}
