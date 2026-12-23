// La plaza entera se queda congelada a medio paso, con pájaros quietos en el aire; aparece el icono de pausa y él salta feliz entre la gente.
import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(7).inicio - 0.04;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.pausa(g, t, v.frase(7).t('congeló')); c.rotulo(g, t, v.frase(8).inicio, 'MUNDO EN PAUSA'); } });
