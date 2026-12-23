import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(13).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.destello(g, t, v.frase(13).t('presioné') + 0.25, 1.2, '255,236,170'); } });
