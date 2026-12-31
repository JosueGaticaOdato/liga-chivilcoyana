/**
 * @module services/partidoService
 * Capa de servicio para la entidad Partido
 * Encapsula todas las peticiones a la API externas relacionadas con los partidos
 */

import { cache } from "react";
import { apiFetch } from "../lib/api";
import { ApiResponse } from "../types/api";
import { Partido } from "../types/partido";

/**
 * Obtiene la lista completa de partidos
 *
 * @returns Promesa que resuleve con el arreglo de partidos
 */
export async function getPartidos(): Promise<Partido[]> {
  const response = await apiFetch<ApiResponse<Partido[]>>("/partidos");

  return response.data;
}
