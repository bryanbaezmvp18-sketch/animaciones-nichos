// Desde la calle hacia arriba: el cielo nocturno se agrieta con grietas que brillan y se abren dos ojos gigantescos que miran la ciudad.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(10).inicio - 0.04;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url);
