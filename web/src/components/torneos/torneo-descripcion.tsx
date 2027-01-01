/**
 * @module components/torneos/TorneoDescripcion
 * Componente visual para la page de torneo, que describe el torneo
 */

import { Partido } from "@/src/types/partido";
import { Calendar, Clock, LocateFixed, Trophy } from "lucide-react";
import { formatDate, formatDatePartido, formatTime } from "@/src/utils/date";
import { Torneo, TorneoDetail } from "@/src/types/torneo";
import TorneoInfoItem from "./torneo-info-item";

/**
 * Propiedades esperadas por el componente PartidoInfo
 */
type TorneoDescripcionProps = {
  torneo: TorneoDetail;
};

/**
 * Renderiza la descripcion de un torneo
 *
 * @param props - Propiedades del componente
 * @param props.torneo - Objeto con la informacion del torneo a renderizar
 * @returns Elemento TSX que representa la tarjeta del torneo
 */
export default function TorneoDescripcion({ torneo }: TorneoDescripcionProps) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl bg-(--color-blanco) p-4 lg:col-start-5 lg:row-start-2">
      <h3 className="border-b border-(--color-secundario) pb-3 text-left text-[1.4rem]">
        Sobre el torneo
      </h3>

      <p className="text-[0.95rem] leading-[1.3rem] text-(--color-letras-terceario)">
        {torneo.descripcion}
      </p>
    </section>
  );
}
