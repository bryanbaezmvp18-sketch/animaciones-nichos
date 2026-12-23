import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(7).t('cientos') - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.acecho(g, t, .5, '70,0,0'); } });
