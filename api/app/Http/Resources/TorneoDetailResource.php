<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class TorneoDetailResource extends JsonResource
{

  // Representacion completa del torneo
  public function toArray(Request $request): array
  {
    return [
      'id' => $this->id,
      'nombre' => $this->nombre,
      'slug' => $this->slug,
      'estado' => $this->estado,

      'temporada' => $this->whenLoaded('temporada', function () {
        return $this->temporada ? [
          'id' => $this->temporada->id,
          'nombre' => $this->temporada->nombre,
        ] : null;
      }),
      'categoria' => $this->whenLoaded('categoria', function () {
        return $this->categoria ? [
          'id' => $this->categoria->id,
          'nombre' => $this->categoria->nombre,
        ] : null;
      }),

      'fecha_inicio' => $this->fecha_inicio,
      'fecha_fin' => $this->fecha_fin,
      'descripcion' => $this->descripcion,

      // Atributos calculados
      'cantidad_equipos' => $this->cantidad_equipos,
      
      // Información deportiva
      'tabla' => EquipoCompeticionResource::collection(
          $this->tabla
      ),

      'partidos' => PartidoResource::collection(
          $this->partidos
      ),
    ];
  }
}
