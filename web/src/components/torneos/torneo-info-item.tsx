/**
 * @module components/torneos/TorneoInfoItem
 * Componente visual para el componente TorneoInfo
 * Presenta la estructura semantica de cada item que se encuentra en TorneoInfo (fecha, estado, equipos)
 */

import { LucideIcon } from "lucide-react";

/**
 * Propiedades esperadas por el componente
 */
interface TorneoInfoItemProps {
  icon: LucideIcon;
  label: string;
  value: string;
  variant?: "default" | "estado";
}

export default function TorneoInfoItem({
  icon: Icon,
  label,
  value,
  variant = "default",
}: TorneoInfoItemProps) {
  return (
    <article className="flex items-center gap-4">
      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-(--color-degradado-1) to-(--color-degradado-2) text-(--color-blanco)">
        {/* ICONO */}
        <Icon className="text-[2rem]" />
      </span>

      <div>
        {/* LABEL */}
        <h4 className="pb-1 text-[0.9rem] font-bold text-(--color-letras-cuaternario) uppercase">
          {label}
        </h4>

        {/* VALUE */}
        {variant === "estado" ? (
          <p className="flex items-center gap-1.5 text-base font-extrabold">
            <span
              className={`h-[0.7rem] w-[0.7rem] rounded-full ${
                value === "En Curso"
                  ? "bg-(--color-success)"
                  : "bg-(--color-error)"
              }`}
            />
            {value}
          </p>
        ) : (
          <p className="text-base font-extrabold">{value}</p>
        )}
      </div>
    </article>
  );
}
