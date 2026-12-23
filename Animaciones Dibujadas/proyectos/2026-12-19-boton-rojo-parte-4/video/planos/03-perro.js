import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(3).inicio;
export const entrada = "barrido";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.rotulo(g, t, v.frase(3).t('cubitos'), '¡FIRULAIS, NOOO!', '#f2c94c'); } });
