/**
 * Constantes de roles de usuario para Synaptica SGI.
 * Usar estas constantes en lugar de strings literales
 * para evitar errores de tipeo y facilitar refactorizaciones.
 */
export const ROLES = {
  ADMIN: 'superusuario',
  MANAGER: 'manager',
  EMPLOYEE: 'empleado',
};

/**
 * Grupos de roles pre-definidos para uso en rutas protegidas.
 */
export const ROLE_GROUPS = {
  /** Todos los roles autenticados */
  ALL: [ROLES.EMPLOYEE, ROLES.MANAGER, ROLES.ADMIN],
  /** Solo roles administrativos (manager + admin) */
  ADMIN_ONLY: [ROLES.MANAGER, ROLES.ADMIN],
  /** Solo superusuarios */
  SUPER_ONLY: [ROLES.ADMIN],
  /** Solo empleados */
  EMPLOYEE_ONLY: [ROLES.EMPLOYEE],
};
