/**
 * @module components/partido/PartidoCard
 * Componente visual para la entidad Partido
 * Muestra la informacion de un Partido en formato de tarjeta (card)
 */

import { EstadoPartido, Partido } from "@/src/types/partido";
import { formatDatePartido } from "@/src/utils/date";

/**
 * Propiedades esperadas por el componente PartidobCard
 */
type PartidoCardProps = {
  partido: Partido;
};

/**
 * Estados posibles de un partido
 */
const coloresEstado: Record<EstadoPartido, string> = {
  programado: "bg-(--color-stay)",
  en_vivo: "bg-(--color-error)",
  finalizado: "bg-(--color-primario)",
  suspendido: "bg-(--color-warning)",
  postergado: "bg-(--color-warning)",
};

/**
 * Renderiza la tarjeta de un partido
 *
 * @param props - Propiedades del componente
 * @param props.partido - Objeto con la informacion del partido a renderizar
 * @returns Elemento TSX que representa la tarjeta del partido
 */
export default function PartidoCard({ partido }: PartidoCardProps) {
  return (
    <article className="w-full max-w-120 rounded-2xl bg-(--color-blanco) p-6 font-(--fuente-primaria) shadow-(--sombra-suave) transition-transform duration-300 ease-in-out lg:hover:-translate-y-1">
      <a href={`/partidos/${partido.slug}`} className="flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <time
            dateTime={`formatDatePartido(partido.fecha_hora)`}
            className="text-[0.85rem] font-black tracking-[0.02rem] text-(--color-letras-terceario) uppercase"
          >
            {formatDatePartido(partido.fecha_hora)}
          </time>

          {partido.estado === "en_vivo" ? (
            <span className="inline-flex items-center gap-1.5 rounded bg-(--color-error) px-3 py-1 text-xs font-bold text-(--color-letras-secundario) uppercase">
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-(--color-blanco)"></span>
              En Vivo
            </span>
          ) : (
            <span
              className={`rounded px-3 py-1 text-xs font-bold text-(--color-letras-secundario) uppercase ${
                coloresEstado[partido.estado]
              }`}
            >
              {partido.estado.replace(/_/g, " ")}
            </span>
          )}
        </header>

        <main className="flex items-center justify-between">
          <article className="flex flex-1 flex-col items-center gap-3">
            <figure className="h-17.5 w-15">
              {partido.local.escudo ? (
                <img
                  className="h-full w-full object-contain"
                  src={partido.local.escudo}
                  alt={`Escudo de ${partido.local.nombre}`}
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-md bg-gray-100 text-sm text-gray-500">
                  Sin escudo
                </div>
              )}
            </figure>

            <h3 className="m-0 text-center text-[0.9rem] font-bold text-(--color-letras-primario)">
              {partido.local.nombre ?? partido.local.nombre ?? "Local"}
            </h3>
          </article>

          <span className="text-2xl font-extrabold {{ $partido.estado === 'en_vivo' ? 'text-red-500' : 'text-(--color-letras-cuaternario)' }} mx-4">
            {partido.estado === "programado" ? (
              <span>VS</span>
            ) : (
              <>
                <span>{partido.goles_local ?? 0}</span>-
                <span>{partido.goles_visitante ?? 0}</span>
              </>
            )}
          </span>

          <article className="flex flex-1 flex-col items-center gap-3">
            <figure className="h-17.5 w-15">
              {partido.visitante.escudo ? (
                <img
                  className="h-full w-full object-contain"
                  src={partido.visitante.escudo}
                  alt={`Escudo de ${partido.visitante.nombre}`}
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-md bg-gray-100 text-sm text-gray-500">
                  Sin escudo
                </div>
              )}
            </figure>

            <h3 className="m-0 text-center text-[0.9rem] font-bold text-(--color-letras-primario)">
              {partido.visitante.nombre ??
                partido.visitante.nombre ??
                "Visitante"}
            </h3>
          </article>
        </main>

        <footer className="flex flex-col items-center justify-center gap-[0.2rem] text-center">
          <h4 className="text-[0.8rem] font-semibold tracking-[0.05rem] text-(--color-letras-cuaternario) uppercase">
            {partido.estadio.nombre ?? "Estadio: A definir"}
          </h4>

          <p className="text-[0.7rem] font-semibold tracking-[0.05rem] text-(--color-letras-cuaternario) uppercase">
            Torneo {partido.torneo.nombre} {partido.torneo.temporada.nombre} -
            Fecha {partido.jornada}
          </p>
        </footer>
      </a>
    </article>
  );
}
