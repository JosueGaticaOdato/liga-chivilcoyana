/**
 * Extrae la ID que esta al final de un slug
 *
 * @param slug del partido (Ej. "independiente-vs-gimnasia-2026-08-01-1")
 * @returns ID del partido
 */
export function obtenerIdDesdeSlug(slug: string): number | null {
  const partes = slug.split("-");

  const ultimoSegmento = partes.at(-1);

  if (!ultimoSegmento) {
    return null;
  }

  if (!/^\d+$/.test(ultimoSegmento)) {
    return null;
  }

  const id = Number(ultimoSegmento);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }

  return id;
}
