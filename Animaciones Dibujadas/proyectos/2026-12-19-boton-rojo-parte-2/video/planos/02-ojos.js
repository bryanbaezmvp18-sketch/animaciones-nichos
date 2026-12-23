import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(2).inicio - 0.04;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.reanuda(g, t, v.frase(2).t('tiempo')); c.destello(g, t, v.frase(2).t('iluminaron'), 0.3, '255,60,60'); } });
