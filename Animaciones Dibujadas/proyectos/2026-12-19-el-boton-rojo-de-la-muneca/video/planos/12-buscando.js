// Primer plano del hombre de negro: «Llevamos treinta años buscándote».
import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(14).inicio - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => c.rotulo(g, t, v.frase(14).t('treinta'), 'BUSCADO: 30 AÑOS', '#ff6a5a') });
