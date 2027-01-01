/**
 * @module types/torneos
 * Definiciones de tipos e interfaces para la entidad Torneo.
 * Centraliza la estructura de datos compartida entre la API y el frontend.
 */

import { Categoria } from "./categoria";
import { Partido } from "./partido";
import { EquipoCompeticion } from "./tabla-posiciones";
import { Temporada } from "./temporada";

export type TorneoEstado = "planificado" | "en_curso" | "finalizado";

/**
 * Representa un torneo dentro del sistema.
 */
export interface Torneo {
  id: number;
  nombre: string;

  temporada: Temporada;
  categoria: Categoria;

  slug: String;
  estado: TorneoEstado;
}

/**
 * Representa un torneo completo dentro del sistema.
 * Extiende de los campos de Torneo
 */
export interface TorneoDetail extends Torneo {
  fecha_inicio: string;
  fecha_fin: string;
  cantidad_equipos: number;
  descripcion: String;

  //Tabla de posiciones
  tabla: EquipoCompeticion[];

  //Partidos
  partidos: Partido[];
}
