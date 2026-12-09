import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Porque a veces, perder a alguien es el primer paso para volver a encontrarte contigo mismo. Amén.» Zoom: un lago
// quieto al amanecer; ella de pie en una roca, mira el agua; en «encontrarte» su reflejo se ilumina y le sonríe; en
// «mismo» se lleva la mano al pecho. «AMÉN».
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "zoom";
const T0 = f(10).inicio, Tpri = f(10).t("primer"), Tenc = f(10).t("encontrarte"), Tmis = f(10).t("mismo"), Tamen = f(11).t("amen"), FIN = v.duracion;
const [PX, PY] = p.PIE_LAGO, E = 0.7;
const cam = (t) => { const u = su(tr(t, T0, Tenc)), w = su(tr(t, Tmis, FIN)); return { x: mz(mz(560, PX + 40, u), 560, w), y: mz(mz(1150, PY - 60, u), 1240, w), z: mz(mz(0.95, 1.3, u), 0.85, w) }; };
export function dibuja(g, t) {
  const c = cam(t), brillo = su(tr(t, Tenc - 0.2, Tenc + 0.5));
  const P = k.conVida(k.postura("de pie", null, 0, { cuello: 0.35 * su(tr(t, Tpri, Tenc)) - 0.2 * su(tr(t, Tmis, Tamen)), brazoA: -0.1 * su(tr(t, Tmis - 0.2, Tmis + 0.3)), codoA: 1.9 * su(tr(t, Tmis - 0.2, Tmis + 0.3)) }), t, 3);
  p.lago(g, t, c, (g, espejo) => {
    k.persona(g, PX, PY - k.alturaCadera(P) * E, P, { esc: E, t, triste: espejo ? 0 : 1 - brillo, sombra: !espejo });
    if (espejo && brillo > 0) k.brillo(g, PX, PY - 200 * E, 260, "255,226,170", 0.5 * brillo);
  }, brillo);
  k.palabraAnimada(g, "AMÉN", 540, 720, t, Tamen - 0.02, { tam: 170 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55, velo: su(tr(t, Tamen - 0.3, Tamen)) });
}
