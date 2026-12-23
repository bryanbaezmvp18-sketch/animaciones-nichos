// Primer plano del protagonista de noche: una luz enorme barre la calle desde arriba tres veces (huss, huss, huss); duda y sonríe con picardía.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(6).inicio - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url);
