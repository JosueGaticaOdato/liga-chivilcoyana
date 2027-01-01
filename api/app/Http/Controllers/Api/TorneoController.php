<?php

namespace App\Http\Controllers\Api;

use App\Http\Resources\TorneoResource;
use App\Http\Resources\TorneoDetailResource;
use App\Models\Torneo;
use App\Models\EquipoCompeticion;
use Illuminate\Http\Request;

class TorneoController
{

  public function index()
  {
    // Obtener todos los torneos con sus relaciones 'temporada' y 'categoria'
    $torneos = Torneo::with([
      'temporada',
      'categoria',
    ])->get();

    return TorneoResource::collection($torneos)
      ->response()
      ->setStatusCode(200);
  }

  /**
   * Store a newly created resource in storage.
   */
  public function store(Request $request)
  {
    //
  }

  public function show(Torneo $torneo)
  {
    // Cargar relacion
    $torneo->load(['temporada', 'categoria']);

    // Obtener equipos participantes
    $tabla = EquipoCompeticion::whereHas(
        'zona.fase',
        function ($query) use ($torneo) {
            $query->where('torneo_id', $torneo->id);
        }
    )
    ->with(['equipo.club'])
    ->get();

    // Cantidad de equipos únicos
    $torneo->cantidad_equipos = $tabla
        ->pluck('equipo_id')
        ->unique()
        ->count();

    // Obtener solamente 3 partidos
    $torneo->partidos = $torneo->partidos()
        ->with(['equipoLocal', 'equipoVisitante'])
        ->limit(3)
        ->get();

    $torneo->tabla = $tabla;

    return (new TorneoDetailResource($torneo))
      ->response()
      ->setStatusCode(200);
  }

  /**
   * Update the specified resource in storage.
   */
  public function update(Request $request, string $id)
  {
    //
  }

  /**
   * Remove the specified resource from storage.
   */
  public function destroy(string $id)
  {
    //
  }
}
