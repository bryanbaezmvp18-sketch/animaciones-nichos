import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = 0;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.cuenta(g, t, [['7', v.frase(1).t('Siete')], ['6', v.frase(1).t('seis')], ['5', v.frase(1).t('cinco')]]); } });
