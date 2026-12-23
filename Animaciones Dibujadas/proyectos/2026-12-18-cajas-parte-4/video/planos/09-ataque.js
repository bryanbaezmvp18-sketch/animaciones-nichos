// Vista aérea: el alcalde señala y los guardias saltan de la muralla y corren con lanzas rojas.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(9).inicio - 0.04;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url);
