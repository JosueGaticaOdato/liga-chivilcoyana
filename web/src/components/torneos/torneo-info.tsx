/**
 * @module components/torneos/TorneoInfo
 * Componente visual para la page de torneo
 * Muestra fecha, hora, estado y participantes de un torneo
 */

import { Partido } from "@/src/types/partido";
import { Calendar, Clock, LocateFixed, Trophy } from "lucide-react";
import { formatDate, formatDatePartido, formatTime } from "@/src/utils/date";
import { Torneo, TorneoDetail } from "@/src/types/torneo";
import TorneoInfoItem from "./torneo-info-item";

/**
 * Propiedades esperadas por el componente PartidoInfo
 */
type TorneoInfoProps = {
  torneo: TorneoDetail;
};

/**
 * Renderiza la info de un partido
 *
 * @param props - Propiedades del componente
 * @param props.partido - Objeto con la informacion del partido a renderizar
 * @returns Elemento TSX que representa la tarjeta del partido
 */
export default function TorneoInfo({ torneo }: TorneoInfoProps) {
  return (
    <section className="flex flex-col gap-6 rounded-xl border-b-4 border-l-8 border-b-transparent border-l-(--color-primario) bg-(--color-blanco) p-6 shadow-(--sombra-ultra-suave) md:flex-row md:justify-around lg:col-span-5">
      {/* Cantidad de equipos */}
      <TorneoInfoItem
        icon={Trophy}
        label="Equipos"
        value={`${torneo.cantidad_equipos} equipos`}
      />

      {/* Estado */}
      <TorneoInfoItem
        icon={Trophy}
        label="Estado"
        value={torneo.estado === "en_curso" ? "En Curso" : "Finalizado"}
        variant="estado"
    />

      {/* Inicio */}
      <TorneoInfoItem
        icon={Trophy}
        label="Inicio"
        value={formatDate(torneo.fecha_inicio)}
      />

      {/* Final */}
      {torneo.fecha_fin && (
        <TorneoInfoItem
          icon={Trophy}
          label="Final"
          value={formatDate(torneo.fecha_fin)}
        />
      )}

    </section>
  );
}
