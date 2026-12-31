/**
 * @module app/partidos/[slug]/page
 * Página con detalles de un partido
 * Muestra datos del partido: fecha, hora, equipos, goles, etc.
 */

import HeaderPage from "@/src/components/layout/HeaderPages";
import PartidoInfo from "@/src/components/partidos/partido-info";
import PartidoMarcador from "@/src/components/partidos/partido-marcador";
import { getClubBySlug } from "@/src/services/clubService";
import { getPartido } from "@/src/services/partidoService";
import { formatDate, formatTime } from "@/src/utils/date";
import { obtenerIdDesdeSlug } from "@/src/utils/partido-url";

import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

/**
 * Propiedades esperadas para la pagina
 */
interface PartidoPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * Renderiza la pagina de detalle de un club
 *
 * Obtiene el club correspondiente al slug recibido en la URL
 * y muestra su información. Si el club no existe o no puede
 * obtenerse, redirige a la página 404.
 *
 * @param params - Parámetros dinámicos de la ruta.
 * @returns Contenido de la página del club.
 */
export default async function PartidoPage({ params }: PartidoPageProps) {
  const { slug } = await params;

  // ID Valido
  const id = obtenerIdDesdeSlug(slug);

  if (id === null) {
    notFound();
  }

  // Partido valido
  const partido = await getPartido(id);

  if (!partido) {
    notFound();
  }

  // Slug valido (sino, dos urls distintas apuntan a lo mismo)
  if (slug !== partido.slug) {
    permanentRedirect(`/partido/${partido.slug}`);
  }

  return (
    <>
      <HeaderPage
        title={`Torneo ${partido.torneo.nombre}`}
        subtitle={`Fecha ${partido.jornada}`}
      />
      <PartidoInfo partido={partido}/>

      <PartidoMarcador partido={partido}/>
    </>
  );
}
