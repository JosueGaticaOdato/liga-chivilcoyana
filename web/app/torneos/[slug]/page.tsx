/**
 * @module app/torneos/[slug]/page
 * Página con detalles de un torneo
 * Muestra datos del torneo: nombre, fecha, equipos, etc.
 */

import HeaderPage from "@/src/components/layout/HeaderPages";
import PartidoInfo from "@/src/components/partidos/partido-info";
import PartidoMarcador from "@/src/components/partidos/partido-marcador";
import TorneoDescripcion from "@/src/components/torneos/torneo-descripcion";
import TorneoInfo from "@/src/components/torneos/torneo-info";
import TorneoTabla from "@/src/components/torneos/torneo-tabla";
import TorneoPartidos from "@/src/components/torneos/torneo-partido";
import { getClubBySlug } from "@/src/services/clubService";
import { getPartido } from "@/src/services/partidoService";
import { getTorneoBySlug } from "@/src/services/torneoService";
import { formatDate, formatTime } from "@/src/utils/date";
import { obtenerIdDesdeSlug } from "@/src/utils/partido-url";

import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

/**
 * Propiedades esperadas para la pagina
 */
interface TorneoPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * Renderiza la pagina de detalle de un torneo
 *
 * Obtiene el torneo correspondiente al slug recibido en la URL
 * y muestra su información. Si el torneo no existe o no puede
 * obtenerse, redirige a la página 404.
 *
 * @param params - Parámetros dinámicos de la ruta.
 * @returns Contenido de la página del torneo.
 */
export default async function TorneoPage({ params }: TorneoPageProps) {
  const { slug } = await params;

  // Torneo valido
  const torneo = await getTorneoBySlug(slug);

  if (!torneo) {
    notFound();
  }

  return (
    <>
      <HeaderPage
        title={`Torneo ${torneo.nombre} ${torneo.temporada.nombre}`}
      />

      <main className="mx-4 flex flex-col gap-8 lg:mx-40 lg:grid lg:grid-cols-5">
        {/* Informacion del toreno */}
        <TorneoInfo torneo={torneo} />

        {/* Tabla de posiciones */}
        <TorneoTabla slug={torneo.slug} tabla={torneo.tabla} />

        {/* Sobre el torneo */}
        <TorneoDescripcion torneo={torneo} />

        {/* Partidos del torneo */}
        <TorneoPartidos torneo={torneo} />
      </main>
    </>
  );
}
