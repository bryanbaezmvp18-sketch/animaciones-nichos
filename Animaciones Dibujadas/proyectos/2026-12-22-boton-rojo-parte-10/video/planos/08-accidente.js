import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(4).inicio;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.velo(g, Math.pow(c.tramo(t, v.frase(4).t('accidente') - 0.05, v.frase(4).t('Llevas')), 2.2), '255,250,235'); } });
