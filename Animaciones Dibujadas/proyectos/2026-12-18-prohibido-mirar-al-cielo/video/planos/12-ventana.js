// El protagonista se acerca a una gran ventana redonda; detrás, el espacio y un planeta morado con anillos.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(17).inicio - 0.04;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url);
