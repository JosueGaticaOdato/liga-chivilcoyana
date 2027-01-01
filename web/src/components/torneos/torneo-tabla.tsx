/**
 * @module components/torneos/TorneoTabla
 * Componente visual para el page de Torneo, donde muestra la
 * tabla de posiciones de un torneo
 */

import { Partido } from "@/src/types/partido";
import {
  ArrowBigRight,
  ArrowRight,
  Calendar,
  ChartColumn,
  Clock,
  Link,
  LocateFixed,
  Trophy,
} from "lucide-react";
import { formatDate, formatDatePartido, formatTime } from "@/src/utils/date";
import { Torneo, TorneoDetail } from "@/src/types/torneo";
import TorneoInfoItem from "./torneo-info-item";
import TablaPosiciones from "./tabla-posicione";
import { EquipoCompeticion } from "@/src/types/tabla-posiciones";

/**
 * Propiedades esperadas por el componente TorneoTabla
 */
type TorneoTablaProps = {
  slug: String;
  tabla: EquipoCompeticion[];
};

/**
 * Renderiza la info de un partido
 *
 * @param props - Propiedades del componente
 * @param props.partido - Objeto con la informacion del partido a renderizar
 * @returns Elemento TSX que representa la tarjeta del partido
 */
export default function TorneoTabla({ slug, tabla }: TorneoTablaProps) {
  return (
    <section className="w-full lg:col-span-4 lg:row-span-2 lg:row-start-2">
      <div className="flex flex-col items-center justify-between gap-4 p-4 md:flex-row md:gap-0">
        {/* HEADER */}
        <h2 className="flex items-center gap-3 text-[1.4rem] font-extrabold md:text-[1.6rem]">
          <ChartColumn className="text-[1.5rem] text-(--color-primario)" />
          Tabla de Posiciones
        </h2>

        {/* LINK */}
        {tabla.length > 0 && (
          <Link
            href={`/torneos/${slug}/tabla`}
            className="flex items-center gap-2 text-base text-(--color-links) transition-all duration-300 lg:hover:border-b lg:hover:border-(--color-links) lg:hover:text-[1.1rem]"
          >
            Ver tabla completa
            
            <ArrowRight />
          </Link>
        )}
      </div>

      {tabla.length === 0 ? (
        <p className="flex items-center justify-center py-6 text-(--color-letras-terceario)">
          No hay datos de tabla disponibles.
        </p>
      ) : (
        <article>
          <div className="w-full overflow-x-auto [webkit-overflow-scrolling:touch]">
            {/* <x-tabla-posiciones :equipos="$tabla" :limit="$limite" variant="simple" /> */}
            {<TablaPosiciones equipos={tabla} limit={5} variant="simple" />}
          </div>
        </article>
      )}
    </section>
  );
}
