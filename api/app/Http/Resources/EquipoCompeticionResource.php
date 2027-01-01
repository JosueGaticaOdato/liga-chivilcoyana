<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class EquipoCompeticionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'equipo' => [
                'id' => $this->equipo_id,
                'nombre' => $this->equipo?->club?->nombre,
                'escudo' => $this->equipo?->club?->escudo ? Storage::disk('public')->url($this->equipo->club->escudo) : null,
            ],
            'partidos_jugados' => $this->partidos_jugados,
            'ganados' => $this->ganados,
            'empatados' => $this->empatados,
            'perdidos' => $this->perdidos,
            'goles_favor' => $this->goles_favor,
            'goles_contra' => $this->goles_contra,
            'diferencia_goles' => $this->diferencia_goles,
            'puntos' => $this->puntos,
            'puntos_deducidos' => $this->puntos_deducidos,
        ];
    }
}
