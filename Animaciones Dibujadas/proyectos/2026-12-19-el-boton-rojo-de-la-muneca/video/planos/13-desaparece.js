// Muy cerca de la muñeca: intenta presionar el botón temblando… y el botón se deshace en píxeles.
import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(15).inicio - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => c.pixeles(g, t, v.frase(16).t('desaparecido'), 400, 640) });
