export type TablaPosicionesVariant = "full" | "simple";

export interface EquipoCompeticion {
  id: number;
  equipo: {
    id: number;
    nombre: string;
    escudo: string;
    };
  
  partidos_jugados: number;
  ganados: number;
  empatados: number;
  perdidos: number;
  goles_favor: number;
  goles_contra: number;
  diferencia_goles: number;
  puntos: number;
  puntos_deducidos: number;
}