// Dentro de una cápsula de vidrio con líquido azul y cables, el protagonista abre los ojos asustado entre burbujas.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(15).t('desperté') - 0.06;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url);
