import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(19).t('un') + 0.08;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.destello(g, t, v.frase(19).t('un') + 0.25, 0.35, '170,220,255'); c.pregunta(g, t, v.frase(19).fin - 0.25, '¿LO PRESIONA?', 'Comenta SÍ o NO'); c.continuara(g, t, v.frase(19).fin - 0.2); } });
