/**
 * @module components/partido/PartidoInfoItem
 * Componente visual para el componente PartidoInfo
 * Presenta la estructura semantica de cada item que se encuentra en ParitodInfo (fecha, hora, estadio y torneo)
 */

import { LucideIcon } from "lucide-react";

/**
 * Propiedades esperadas por el componente
 */
interface PartidoInfoItemProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

export default function PartidoInfoItem({
  icon: Icon,
  label,
  value,
}: PartidoInfoItemProps) {
  return (
    <li className="flex flex-row items-center gap-4">
      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-(--color-degradado-1) to-(--color-degradado-2) text-(--color-blanco)">
        {/* ICONO */}
        <Icon className="text-[2rem]" />
      </span>

      <div>
        {/* LABEL */}
        <h4 className="pb-[0.3rem] text-[0.9rem] font-bold text-(--color-letras-cuaternario) uppercase">
          {label}
        </h4>

        {/* VALUE */}
        <p className="text-base font-black">
          {value}
        </p>
      </div>
    </li>
  );
}
