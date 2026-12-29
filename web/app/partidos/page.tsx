/**
 * @module app/partidos/page
 * Página principal de la sección de Partidos.
 * Punto de entrada (Server Component) para la ruta /partidos en el App Router de Next.js.
 */

import type { Metadata } from "next";
import { getPartidos } from "@/src/services/partidoService";
import HeaderPage from "@/src/components/layout/HeaderPages";
import PartidoCard from "@/src/components/partidos/PartidoCard";

/**
 * Metadatos estáticos de la página para optimización SEO
 * y configuración del título en la pestaña del navegador.
 */
export const metadata: Metadata = {
  title: "Partidos",
};

/**
 * Renderiza la vista principal donde se visualizarán los partidos.
 * Al ser una función asíncrona, permite realizar fetching de datos directamente en el servidor.
 *
 * @returns Elemento JSX que representa el contenido de la página.
 */
export default async function PartidosPage() {
  try {
    const partidos = await getPartidos();
  
    return (
      <>
        <HeaderPage title="Partidos" />
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-[1.2rem] p-8">
          {partidos.map(function (partido) {
            return <PartidoCard key={partido.id} partido={partido} />;
          })}
        </section>
      </>
    )
  
  } catch {
    return <div>H1</div>
  }
  return 
}
