import {
  EquipoCompeticion,
  TablaPosicionesVariant,
} from "@/src/types/tabla-posiciones";

interface TablaPosicionesProps {
  equipos: EquipoCompeticion[];
  limit?: number | null;
  variant?: TablaPosicionesVariant;
}

export default function TablaPosiciones({
  equipos,
  limit,
  variant = "full",
}: TablaPosicionesProps) {
  // Limitar cantidad de equipos si corresponde
  const equiposMostrar = limit ? equipos.slice(0, limit) : equipos;

  const esCompleta = variant === "full";

  return (
    <table className="mx-auto min-w-[80%] table-fixed border-collapse bg-(--color-bg-body) font-(--fuente-primaria) whitespace-nowrap">
      {/* HEADER */}
      <thead>
        <tr className="bg-(--color-primario) text-[0.9rem] font-bold text-(--color-letras-secundario) md:text-base lg:text-[1.1rem]">
          <th className="w-32 border-l-4 border-(--color-primario) px-2 py-3 text-center">
            Pos
          </th>

          <th className="sticky left-0 z-3 w-72 bg-(--color-primario) px-2 py-3 pl-4 text-left lg:static lg:w-auto">
            Equipo
          </th>

          <th className="w-[6.9rem] px-2 py-3 text-center">PTS</th>
          <th className="w-[6.9rem] px-2 py-3 text-center">PJ</th>

          {esCompleta ? (
            <>
              <th className="w-[6.9rem] px-2 py-3 text-center">PG</th>
              <th className="w-[6.9rem] px-2 py-3 text-center">PE</th>
              <th className="w-[6.9rem] px-2 py-3 text-center">PP</th>
              <th className="w-[6.9rem] px-2 py-3 text-center">GF</th>
              <th className="w-[6.9rem] px-2 py-3 text-center">GC</th>
            </>
          ) : null}

          <th className="w-[6.9rem] px-2 py-3 text-center">DG</th>
        </tr>
      </thead>

      {/* BODY */}
      <tbody>
        {equiposMostrar.map((equipoCompeticion, index) => (
          <tr
            key={equipoCompeticion.id}
            className="border-b border-(--color-body) even:bg-(--color-impares)"
          >
            {/* POSICIÓN */}
            <td className="px-4 py-3 text-center align-middle font-bold">
              {index + 1}
            </td>

            {/* EQUIPO */}
            <td className="sticky left-0 z-2 flex flex-row items-center gap-3 px-4 py-3 pl-4 text-left text-[0.9rem] odd:bg-(--color-blanco) md:text-base lg:static lg:text-[1.1rem]">
              <img
                className="h-6 w-6 object-contain lg:h-7 lg:w-7"
                src={equipoCompeticion.equipo.escudo}
                alt={`Escudo ${equipoCompeticion.equipo.nombre}`}
              />

              <span>{equipoCompeticion.equipo.nombre}</span>
            </td>

            {/* ESTADÍSTICAS */}
            <td className="px-4 py-3 text-center align-middle font-black">
              {equipoCompeticion.puntos}
            </td>

            <td className="px-4 py-3 text-center align-middle">
              {equipoCompeticion.partidos_jugados}
            </td>

            {esCompleta && (
              <>
                <td className="px-4 py-3 text-center align-middle">
                  {equipoCompeticion.ganados}
                </td>

                <td className="px-4 py-3 text-center align-middle">
                  {equipoCompeticion.empatados}
                </td>

                <td className="px-4 py-3 text-center align-middle">
                  {equipoCompeticion.perdidos}
                </td>

                <td className="px-4 py-3 text-center align-middle">
                  {equipoCompeticion.goles_favor}
                </td>

                <td className="px-4 py-3 text-center align-middle">
                  {equipoCompeticion.goles_contra}
                </td>
              </>
            )}

            {/* DIFERENCIA DE GOLES */}
            <td className="px-4 py-3 text-center align-middle">
              {equipoCompeticion.diferencia_goles > 0 ? "+" : ""}
              {equipoCompeticion.diferencia_goles}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
