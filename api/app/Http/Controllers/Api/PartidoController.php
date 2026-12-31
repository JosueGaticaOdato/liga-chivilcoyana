<?php

namespace App\Http\Controllers\Api;

use App\Http\Resources\PartidoResource;
use App\Models\Partido;
use Illuminate\Http\Request;

class PartidoController
{

    public function index()
    {
        // Obtener todos los torneos con sus relaciones
        $partidos = Partido::with([
            'torneo',
            'fase',
            'zona',
            'equipoLocal',
            'equipoVisitante',
            'estadio'
        ])->get();


        return PartidoResource::collection($partidos)
            ->response()
            ->setStatusCode(200);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    public function show(Partido $partido)
    {
        //Cargar relaciones
        $partido->load([
            'torneo',
            'fase',
            'zona',
            'equipoLocal',
            'equipoVisitante',
            'estadio'
        ]);

        return (new PartidoResource($partido))
            ->response()
            ->setStatusCode(200);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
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
