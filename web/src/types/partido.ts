/**
 * @module types/partido
 * Definiciones de tipos e interfaces para la entidad Partido.
 * Centraliza la estructura de datos compartida entre la API y el frontend.
 */

import { Club } from "./club";
import { Equipo } from "./equipo";
import { Estadio } from "./estadio";
import { Fase } from "./fase";
import { Torneo } from "./torneo";
import { Zona } from "./zona";

/**
 * Tipos de estado que puede tener el partido.
 */
export type EstadoPartido =
  "programado" | "en_vivo" | "finalizado" | "suspendido" | "postergado";

/**
 * Representa un partido dentro del sistema.
 */
export interface Partido {
  id: number;
  slug: string;

  // Foreign keys
  torneo: Torneo;
  fase: Fase;
  zona: Zona;

  jornada: number;
  llave: string;
  partido_vuelta: Partido;

  // Foreign keys equipo y estadio
  local: Club;
  visitante: Club;
  estadio: Estadio;

  fecha_hora: string;
  estado: EstadoPartido;

  // Goles
  goles_local: number | null;
  goles_visitante: number | null;

  goles_local_penales: number | null;
  goles_visitante_penales: number | null;
}
