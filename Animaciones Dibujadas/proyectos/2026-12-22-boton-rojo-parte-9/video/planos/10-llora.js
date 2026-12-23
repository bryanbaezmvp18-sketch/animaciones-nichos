import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(4).t('detrás');
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.acecho(g, t, .4, '10,10,50'); } });
