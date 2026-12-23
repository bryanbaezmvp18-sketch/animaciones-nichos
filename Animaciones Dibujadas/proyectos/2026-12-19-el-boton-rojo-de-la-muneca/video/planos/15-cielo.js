// Desde abajo, el cielo azul se abre en una franja de luz y empieza a formarse un mensaje gigantesco que no se alcanza a leer.
import { plano3d } from "../../../../motor3d/puente.mjs";
import { v } from "#voz";
import * as c from "../capas.js";
export const desde = (v) => v.frase(19).inicio - 0.04;
export const entrada = "destello";
export const dibuja = plano3d(import.meta.url, { encima: (g, t) => { c.mensajeRoto(g, t, v.frase(19).t('gigantesco')); c.continuara(g, t, v.frase(19).fin - 0.2); } });
