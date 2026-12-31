/**
 * @module components/partido/partido-marcador
 * Componente visual para la page de partido
 * Contiene los equipos participes del partido, junto con su marcador
 */

import { EstadoPartido, Partido } from "@/src/types/partido";
import { formatDatePartido } from "@/src/utils/date";
import PartidoEquipo from "./partido-equipo";
import PartidoEstado from "./partido-estado";

/**
 * Propiedades esperadas por el componente PartidoMarcador
 */
type PartidoMarcadorProps = {
  partido: Partido;
};

/**
 * Renderiza la tarjeta del marcador de un partido
 *
 * @param props - Propiedades del componente
 * @param props.partido - Objeto con la informacion del partido a renderizar
 * @returns Elemento TSX que representa el marcador del partido
 */
export default function PartidoMarcador({ partido }: PartidoMarcadorProps) {
  return (
    <article className="flex items-stretch justify-between m-4 p-4 bg-(--color-blanco) rounded-xl shadow-(--sombra-suave) md:p-5 md:px-6 md:gap-4 lg:w-[90%] lg:max-w-300 lg:mx-auto lg:p-6 lg:px-8">

      {/* Equipo local */}
      <PartidoEquipo
        nombre={partido.local.nombre}
        escudo={partido.local.escudo}
        condicion="Local"
      />

      {/* Resultado y estad */}
      <section className="flex flex-col items-center justify-around self-stretch gap-1 text-2xl font-extrabold text-(--color-letras-cuaternario) mx-4 after:content-[''] after:block">

        <PartidoEstado estado={partido.estado} />

        {partido.estado === "programado" ? (
          <span className="text-[2.5rem] md:text-5xl font-bold">
            VS
          </span>
        ) : (
          <p
            className="text-[2.5rem] md:text-5xl font-bold"
            aria-label="Resultado del partido"
          >
            <span>{partido.goles_local ?? 0}</span>
            <span> - </span>
            <span>{partido.goles_visitante ?? 0}</span>
          </p>
        )}

      </section>


      {/* Equipo Visitante */}
      <PartidoEquipo
        nombre={partido.visitante.nombre}
        escudo={partido.visitante.escudo}
        condicion="Visitante"
      />

    </article>
  );
}
