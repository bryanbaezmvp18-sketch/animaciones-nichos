import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(7).t('tocaron') - 0.05;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.destello(g, t, v.frase(7).t('tocaron'), 0.2, '200,245,255'); } });
