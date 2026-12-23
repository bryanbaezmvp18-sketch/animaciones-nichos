import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(4).t('Llevas');
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.velo(g, 1 - c.tramo(t, v.frase(4).t('Llevas'), v.frase(4).t('Llevas') + 0.25), '255,250,235'); } });
