// Recuerdo: el alcalde llega con sus guardias; el cielo se vuelve gris, aparecen las cajas en las manos de todos y se levanta la muralla.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(5).inicio - 0.04;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url);
