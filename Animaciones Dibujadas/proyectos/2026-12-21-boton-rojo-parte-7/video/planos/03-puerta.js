import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(2).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.destello(g, t, v.frase(2).t('explotó'), 0.35, '255,220,160'); if (t > v.frase(2).t('explotó')) c.lineas(g, t, 0.5, '255,190,120'); } });
