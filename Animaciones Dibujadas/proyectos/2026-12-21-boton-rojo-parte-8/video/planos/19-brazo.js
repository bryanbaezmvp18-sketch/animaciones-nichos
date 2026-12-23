import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(10).t('subí');
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.lineas(g, t, 0.6, '190,228,255'); } });
