/**
 * @module types/Zona
 * Definiciones de tipos e interfaces para la entidad Zona.
 * Centraliza la estructura de datos compartida entre la API y el frontend.
 */

import { Fase } from "./fase";

/**
 * Representa una zona dentro del sistema.
 */
export interface Zona {
  id: number;
  fase: Fase;
  nombre: string;
}
