import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(15).t('romperse') + 0.95;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.pregunta(g, t, v.frase(15).fin + 0.25, '¿QUÉ REGLA SIGUE?', 'Escríbela en los comentarios'); } });
