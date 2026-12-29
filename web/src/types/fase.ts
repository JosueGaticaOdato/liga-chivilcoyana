/**
 * @module types/Fase
 * Definiciones de tipos e interfaces para la entidad Fase.
 * Centraliza la estructura de datos compartida entre la API y el frontend.
 */

import { Torneo } from "./torneo";

/**
 * Tipos de competición disponibles para una fase.
 */
export type TipoFase =
  | "round_robin"
  | "eliminacion_simple"
  | "eliminacion_ida_vuelta";

/**
 * Representa una fase dentro del sistema.
 */
export interface Fase {
  id: number;
  torneo: Torneo;
  nombre: string;
  orden: number;
  tipo: TipoFase;
}
