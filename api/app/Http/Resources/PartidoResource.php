<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PartidoResource extends JsonResource
{

    // Representacion resumida del partido
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            # Atributos del partido
            'jornada' => $this->jornada,
            'llave' => $this->llave,
            'fecha_hora' => $this->fecha_hora,
            'estado' => $this->estado,

            # Goles
            'goles_local' => $this->goles_local,
            'goles_visitante' => $this->goles_visitante,
            'goles_local_penales' => $this->goles_local_penales,
            'goles_visitante_penales' => $this->goles_visitante_penales,

            # Relaciones
            'torneo' => $this->whenLoaded('torneo', function () {
                return $this->torneo ? [
                    'id' => $this->torneo->id,
                    'nombre' => $this->torneo->nombre,
                    'temporada' => $this->torneo->temporada ? [
                        'id' => $this->torneo->temporada->id,
                        'nombre' => $this->torneo->temporada->nombre,
                    ] : null,
                    'categoria' => $this->torneo->categoria ? [
                        'id' => $this->torneo->categoria->id,
                        'nombre' => $this->torneo->categoria->nombre,
                    ] : null,
                ] : null;
            }),
            'fase' => $this->whenLoaded('fase', function () {
                return $this->fase ? [  
                    'id' => $this->fase->id,
                    'nombre' => $this->fase->nombre,
                ] : null;
            }),
            'zona' => $this->whenLoaded('zona', function () {
                return $this->zona ? [
                    'id' => $this->zona->id,
                    'nombre' => $this->zona->nombre,
                ] : null;
            }),
            'local' => $this->whenLoaded('equipoLocal', function () {
                $equipo = $this->equipoLocal;

                return $equipo ? [
                    'id' => $equipo->id,
                    'nombre' => $equipo->nombre ? : $equipo->club?->nombre,
                    'escudo' => $equipo->club?->escudo,
                ] : null;
            }),
            'visitante' => $this->whenLoaded('equipoVisitante', function () {
                $equipo = $this->equipoVisitante;

                return $equipo ? [
                    'id' => $equipo->id,
                    'nombre' => $equipo->nombre ? : $equipo->club?->nombre,
                    'escudo' => $equipo->club?->escudo,
                ] : null;
            }),
            'estadio' => $this->whenLoaded('estadio', function () {
                return $this->estadio ? [
                    'id' => $this->estadio->id,
                    'nombre' => $this->estadio->nombre,
                ] : null;
            }),
            'partido_vuelta' => $this->whenLoaded('partidoVuelta', function () {
                return $this->partidoVuelta ? [
                    'id' => $this->partidoVuelta->id,
                    'fecha_hora' => $this->partidoVuelta->fecha_hora,
                    'estado' => $this->partidoVuelta->estado,
                ] : null;
            }),
            ];
    }
}
