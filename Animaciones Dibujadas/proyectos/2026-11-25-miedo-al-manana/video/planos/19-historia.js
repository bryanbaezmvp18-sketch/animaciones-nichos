import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…y el miedo no tiene por qué decidir tu historia. Amén.» Barrido al amanecer: ella de frente; detrás, su sombra de
// miedo, que en «decidir» se deshace en polvo; en «historia» abre los brazos y sonríe. «AMÉN».
export const desde = (vv) => vv.frase(10).t("y");
export const entrada = "barrido";
const T0 = f(10).t("y"), Tmie = f(10).t("miedo"), Tdec = f(10).t("decidir"), This = f(10).t("historia"), Tamen = f(11).inicio, FIN = v.duracion;
export function dibuja(g, t) {
  const c = { x: 540, y: mz(1260, 1300, su(tr(t, T0, FIN))), z: mz(1.2, 1.05, su(tr(t, T0, FIN))) };
  p.amanecer(g, t, c, 0.7 + 0.3 * su(tr(t, This - 0.3, This + 0.5)));
  p.conCam(g, c, (g) => {
    p.sombraMiedo(g, t, 690, 1720 - k.altoCabeza("mujer") * 1.2, 1.2, tr(t, Tdec - 0.4, This + 0.3), 0.85 * su(tr(t, T0, Tmie)));
    const u = su(tr(t, This - 0.2, This + 0.4));
    k.figura(g, 480, 1730, { ...p.ELLA, cara: k.expresion("esperanza", "feliz", u), pose: k.poseFrente("manos al pecho", "brazos abiertos", u), t, esc: 1.1, luz: 1, semilla: 9 });
  });
  k.palabraAnimada(g, "AMÉN", 540, 620, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.6, bokeh: 0.4, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
