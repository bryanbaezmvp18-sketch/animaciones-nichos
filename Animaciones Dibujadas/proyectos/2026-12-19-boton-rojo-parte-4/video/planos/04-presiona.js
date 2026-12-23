import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(4).inicio;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.cuenta(g, t, [['3', v.frase(4).t('Tres')], ['2', v.frase(4).t('dos')], ['1', v.frase(4).t('uno')]]); c.onda(g, t, v.frase(4).t('presioné'), 400, 640); c.destello(g, t, v.frase(4).t('presioné') + 0.12, 0.5); } });
