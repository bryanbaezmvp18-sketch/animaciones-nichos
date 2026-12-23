// Presente, cielo rojo: desde abajo, el alcalde aparece sobre la muralla con reflectores rojos y sus guardias.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(7).inicio - 0.04;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url);
