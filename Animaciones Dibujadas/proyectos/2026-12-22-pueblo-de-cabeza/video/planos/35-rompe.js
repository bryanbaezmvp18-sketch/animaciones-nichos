import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(15).t('romperse');
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.destello(g, t, v.frase(15).t('romperse') + 0.25, 0.22, '225,248,255'); } });
