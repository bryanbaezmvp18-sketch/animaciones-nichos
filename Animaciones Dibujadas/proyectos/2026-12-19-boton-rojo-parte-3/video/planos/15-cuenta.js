import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(15).inicio;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.cuenta(g, t, [['10', v.frase(15).t('Diez')], ['9', v.frase(15).t('nueve')], ['8', v.frase(15).t('ocho')]]); } });
