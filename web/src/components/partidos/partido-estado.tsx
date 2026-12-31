/**
 * @module components/partido/partido-estado
 * Manejo de estados para el componente PartidoMarcador
 */

import { EstadoPartido } from "@/src/types/partido";

/**
 * Propiedades esperadas por el componente
 */
interface PartidoEstadoProps {
  estado: EstadoPartido;
}

/**
 * Renderiza el estado en base a lo que indica el prop
 *
 * @param props - Propiedades del componente
 * @returns Estado correspondiente de ese marcador enviado como parametro
 */
export default function PartidoEstado({ estado }: PartidoEstadoProps) {
  // Estilos
  const estilos = {
    programado: "bg-(--color-stay)",
    en_vivo: "bg-(--color-error) shadow-[0_0_5px_rgba(239,68,68,0.5)]",
    finalizado: "bg-(--color-primario)",
    suspendido: "bg-(--color-warning)",
    postergado: "bg-(--color-warning)",
  };

  // Nombres para cada estado
  const nombres = {
    programado: "Programado",
    en_vivo: "En vivo",
    finalizado: "Finalizado",
    suspendido: "Suspendido",
    postergado: "Postergado",
  };

  return (
    <span
      className={`rounded px-3 py-1 text-xs font-bold text-(--color-letras-secundario) uppercase ${estilos[estado]}`}
    >
      {nombres[estado]}
    </span>
  );
}
