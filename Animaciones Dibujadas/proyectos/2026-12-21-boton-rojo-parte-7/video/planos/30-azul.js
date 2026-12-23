import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(19).inicio;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.onda(g, t, v.frase(19).t('apareció'), 430, 640, '95,184,255'); c.destello(g, t, v.frase(19).t('apareció'), 0.3, '170,220,255'); } });
