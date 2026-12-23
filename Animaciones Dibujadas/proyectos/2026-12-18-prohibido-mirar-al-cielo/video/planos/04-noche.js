// De noche, el barrio con las ventanas encendidas; el protagonista camina solo por la acera y se frena al oír un ruido sobre su cabeza.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(5).inicio - 0.04;
export const entrada = "fundido";
export const dibuja = plano3d(import.meta.url);
