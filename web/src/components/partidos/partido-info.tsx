/**
 * @module components/partido/PartidoInfo
 * Componente visual para la page de partido
 * Muestra fecha, hora, estadio y torneo de un partido
 */

import { Partido } from "@/src/types/partido";
import { Calendar, Clock, LocateFixed, Trophy } from "lucide-react";
import { formatDate, formatDatePartido, formatTime } from "@/src/utils/date";
import PartidoInfoItem from "./partido-info-item";

/**
 * Propiedades esperadas por el componente PartidoInfo
 */
type PartidoInfoProps = {
  partido: Partido;
};

/**
 * Renderiza la info de un partido
 *
 * @param props - Propiedades del componente
 * @param props.partido - Objeto con la informacion del partido a renderizar
 * @returns Elemento TSX que representa la tarjeta del partido
 */
export default function PartidoInfo({ partido }: PartidoInfoProps) {
  return (
    <section className="m-4 flex flex-col gap-4 rounded-xl border-b-[5px] border-l-8 border-(--color-primario) border-b-transparent bg-(--color-blanco) p-4 shadow-(--sombra-suave) lg:mx-auto lg:w-[90%] lg:max-w-300">
      <h2 className="text-2xl font-black">Datos del partido</h2>

      <ul className="flex w-full flex-col justify-evenly gap-2 lg:flex-row">
        <PartidoInfoItem
          icon={Calendar}
          label="Fecha"
          value={formatDate(partido.fecha_hora)}
        />

        <PartidoInfoItem
          icon={Clock}
          label="Hora"
          value={`${formatTime(partido.fecha_hora)} Hs.`}
        />

        <PartidoInfoItem
          icon={LocateFixed}
          label="Estadio"
          value={partido.estadio?.nombre ?? "A definir"}
        />

        <PartidoInfoItem
          icon={Trophy}
          label="Torneo"
          value={`${partido.torneo.nombre} ${partido.torneo.temporada.nombre}`}
        />
      </ul>
    </section>
  );
}
