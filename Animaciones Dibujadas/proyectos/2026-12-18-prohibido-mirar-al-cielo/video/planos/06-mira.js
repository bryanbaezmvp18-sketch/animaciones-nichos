// Desde abajo, el protagonista levanta la cabeza hacia el cielo y grita de miedo.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(8).inicio - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url);
