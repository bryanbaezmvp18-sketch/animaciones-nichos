// Muy cerca: su dedo se acerca al botón tres veces (huss, huss, huss) y en «botón» lo presiona: destello y onda roja.
import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(5).inicio - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { const T = v.frase(6).t('botón'); c.onda(g, t, T, 400, 640); c.destello(g, t, T, 0.4, '255,235,235'); } });
