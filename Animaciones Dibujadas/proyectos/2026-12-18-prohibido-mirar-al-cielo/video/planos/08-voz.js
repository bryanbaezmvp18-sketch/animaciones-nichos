// Todo se vuelve rojo de alarma: los ojos se ponen rojos, un haz rojo cae sobre el protagonista, aparecen anillos de escaneo y una onda azul de reinicio recorre la ciudad.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(11).inicio - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url);
