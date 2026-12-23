import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(1).t('muñeca') - 0.08;
export const entrada = "zoom";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.senala(g, t, v.frase(1).t('botón'), 400, 630, 115); } });
