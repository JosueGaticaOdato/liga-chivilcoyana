/**
 * Formatea una fecha en español-Argentina
 *
 * @param date - Fecha en formato YYYY-MM-DD.
 * @returns Fecha formateada (ej. 15 de marzo de 1925).
 */
export function formatDate(date: string | null): string {
  if (!date) return "";

  return new Date(date).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Formatea una hora en español-Argentina
 *
 * @param date - Fecha y hora en formato YYYY-MM-DD HH:mm:ss.
 * @returns Hora formateada (ej. 15:00).
 */
export function formatTime(date: string | null): string {
  if (!date) return "";

  return new Date(date).toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/Argentina/Buenos_Aires",
  });
}

/**
 * Formatea una fecha en español-Argentina
 *
 * @param date - Fecha en formato YYYY-MM-DD.
 * @returns Fecha formateada (ej. 15 de marzo).
 */
export function formatDatePartido(date: string | null): string {
  if (!date) return "";

  return new Date(date).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

