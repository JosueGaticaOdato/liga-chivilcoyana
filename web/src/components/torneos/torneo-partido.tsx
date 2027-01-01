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
type TorneoPartidoInfoProps = {
  torneo: TorneoDetail;
};

/**
 * Renderiza la info de un partido
 *
 * @param props - Propiedades del componente
 * @param props.partido - Objeto con la informacion del partido a renderizar
 * @returns Elemento TSX que representa la tarjeta del partido
 */
export default function TorneoPartidoInfo({ torneo }: TorneoPartidoInfoProps) {
  return (
    <div>
        Partidos
    </div>
  );
}
