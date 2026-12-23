// Movimientos de cámara deterministas: rutas con claves, órbitas, temblores.
import { claves, muySuave, ruido, sacudida } from "./util.js";
// ruta([[t, { pos, mira, fov?, giro? }], ...]) → (t) => { pos, mira, fov, giro }
export const ruta = (lista, curva = muySuave) => (t) => claves(lista, t, curva);
// Una órbita alrededor de centro: ángulo en radianes (0 = desde +z), radio, altura.
export const orbita = (centro, radio, altura, angulo) => [centro[0] + Math.sin(angulo) * radio, centro[1] + altura, centro[2] + Math.cos(angulo) * radio];
// Mueve la cámara de la escena E según c = { pos, mira, fov, giro }, con un temblor opcional:
// temblor: { t, fuerza (unidades), golpes: [t0, ...], mano (0-1: cámara en mano, respira) }
export function camara(E, c, temblor = null) {
  let pos = c.pos.slice(), mi = c.mira.slice();
  if (temblor) {
    const t = temblor.t ?? 0, f = temblor.fuerza ?? 0.4;
    let s = 0; for (const g of temblor.golpes || []) s += sacudida(t, g, temblor.dura ?? 0.45);
    const m = temblor.mano ?? 0;
    pos[0] += s * f + ruido(t * 0.7, 1) * m * 0.12; pos[1] += s * f * 0.7 + ruido(t * 0.6, 2) * m * 0.1;
    mi[0] += ruido(t * 0.5, 3) * m * 0.15; mi[1] += ruido(t * 0.55, 4) * m * 0.1;
  }
  return E.mira(pos, mi, { fov: c.fov, giro: c.giro || 0 });
}
