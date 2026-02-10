// Common components
export { default as Header } from "./common/Header/Header";
export { default as Layout } from "./common/Layout/Layout";
export { default as ProtectedRoute } from "./common/ProtectedRoute/ProtectedRoute";
export { default as ThemeToggle } from "./common/ThemeToggle/ThemeToggle";

// Forms
export * from "./forms/FormExtraHour/FormExtraHour";
export { default as IngresoAutorizacionForm } from "./forms/IngresoAutorizacionForm/IngresoAutorizacionForm";
export { default as SolicitudCompensacionForm } from "./forms/SolicitudCompensacionForm/SolicitudCompensacionForm";

// Modals
export { default as ChangePasswordModal } from "./modals/ChangePasswordModal/ChangePasswordModal";

// Feature components
export * from "./features/employee/EmployeeInfo/EmployeeInfo";
export { default as EmployeeManagement } from "./features/employee/EmployeeManagement/EmployeeManagement";
export { default as ExtraHoursDashboard } from "./features/extraHours/ExtraHoursDashboard/ExtraHoursDashboard";
export { default as ExtraHoursMenu } from "./features/extraHours/ExtraHoursMenu/ExtraHoursMenu";
export { default as ExtraHoursSettings } from "./features/extraHours/ExtraHoursSettings/ExtraHoursSettings";
export { default as UpdateDeleteApprove } from "./features/extraHours/UpdateDeleteApprove/UpdateDeleteApprove";
export * from "./features/reports/ReportInfo/ReportInfo";
export { default as GestionAutorizaciones } from "./features/authorization/GestionAutorizaciones/GestionAutorizaciones";
export { default as GestionSolicitudesCompensacion } from "./features/authorization/GestionSolicitudesCompensacion/GestionSolicitudesCompensacion";
