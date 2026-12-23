import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(16).t('las');
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url);
