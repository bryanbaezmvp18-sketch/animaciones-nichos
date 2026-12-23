// La cámara se eleva y revela una sala inmensa con miles de cápsulas con gente dormida, conectadas por cables a una máquina que late.
import { plano3d } from "../../../../motor3d/puente.mjs";
export const desde = (v) => v.frase(16).inicio - 0.04;
export const entrada = "corte";
export const dibuja = plano3d(import.meta.url);
