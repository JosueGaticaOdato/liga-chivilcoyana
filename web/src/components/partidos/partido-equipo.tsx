/**
 * @module components/partido/partido-equipo
 * Componente visual para el componente PartidoMarcador
 * Contiene el equipo: nombre, escudo y local/visitante
 */

import { Equipo } from "@/src/types/equipo";
import { EstadoPartido, Partido } from "@/src/types/partido";
import { formatDatePartido } from "@/src/utils/date";

/**
 * Propiedades esperadas por el componente PartidoMarcador
 */
type PartidoEquipoProps = {
  nombre: string;
  escudo: string | null;
  condicion: "Local" | "Visitante";
};

/**
 * Renderiza la tarjeta del marcador de un partido
 *
 * @param props - Propiedades del componente
 * @param props.partido - Objeto con la informacion del partido a renderizar
 * @returns Elemento TSX que representa el marcador del partido
 */
export default function PartidoEquipo({
  nombre,
  escudo,
  condicion,
}: PartidoEquipoProps) {
  return (
    <section className="flex-1 text-center">
      <header className="flex flex-col items-center gap-2 lg:gap-3">
        <figure className="flex h-17.5 w-15 items-center justify-center rounded-full md:h-28 md:w-24 lg:h-44 lg:w-40">
          {escudo ? (
            <img
              src={escudo}
              alt={`Escudo ${nombre}`}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-md bg-gray-100 text-sm text-gray-500">
              Sin escudo
            </div>
          )}
        </figure>

        <h2 className="text-sm font-semibold md:text-base lg:text-[1.2rem]">
          {nombre}
        </h2>

        <p className="text-xs text-(--color-letras-cuaternario)">{condicion}</p>
      </header>
    </section>
  );
}
