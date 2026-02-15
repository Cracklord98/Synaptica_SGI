/**
 * Configuración de rutas para el Layout.
 * Define qué páginas usan layout completo, cuáles ocultan el header, etc.
 * Esto evita hardcodear rutas dentro del componente Layout.
 */

/** Rutas donde NO se muestra el Header */
export const NO_HEADER_ROUTES = ['/home'];

/** Rutas donde el contenido usa ancho completo (sin max-width) */
export const FULL_WIDTH_ROUTES = ['/home', '/app-menu'];
