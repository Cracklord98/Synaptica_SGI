import "./App.scss";

import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ROLE_GROUPS } from "./config/roles";
import PropTypes from "prop-types";

// Providers
import { AuthProvider } from "./providers/AuthProvider";
import { ConfigProvider } from "./providers/ConfigProvider";
import ThemeProvider from "./context/ThemeContext";

// Common components (loaded eagerly — small, always needed)
import ProtectedRoute from "./components/common/ProtectedRoute/ProtectedRoute";
import Layout from "./components/common/Layout/Layout";
import ErrorBoundary from "./components/common/ErrorBoundary/ErrorBoundary";

// ─── Lazy-loaded pages ────────────────────────────────────────────────
// Auth
const LoginPage = lazy(() => import("./pages/auth/LoginPage/LoginPage"));
const ProfilePage = lazy(() => import("./pages/profile/ProfilePage"));

// Home
const HomePage = lazy(() => import("./pages/home/HomePage/HomePage"));

// Extra Hours
const ExtraHoursMenu = lazy(
  () =>
    import("./components/features/extraHours/ExtraHoursMenu/ExtraHoursMenu"),
);
const AddExtrahour = lazy(
  () => import("./pages/extraHours/AddExtrahourPage/AddExtrahourPage"),
);
const UpdateDeleteApprovePage = lazy(
  () =>
    import("./pages/extraHours/UpdateDeleteApprovePage/UpdateDeleteApprovePage"),
);
const ReportsPage = lazy(
  () => import("./pages/extraHours/ReportsPage/ReportsPage"),
);

// Settings
const SettingsPage = lazy(
  () => import("./pages/departments/Settings/SettingsPage"),
);
const ExtraHoursSettingsPage = lazy(
  () => import("./pages/departments/Settings/ExtraHoursSettingsPage"),
);
const EmployeeManagementPage = lazy(
  () => import("./pages/departments/Settings/EmployeeManagementPage"),
);

// Compensation & Authorization
const SolicitudCompensacionPage = lazy(
  () =>
    import("./pages/compensation/SolicitudCompensacionPage/SolicitudCompensacionPage"),
);
const CompensationHubPage = lazy(
  () => import("./pages/compensation/CompensationHubPage/CompensationHubPage"),
);
const IngresoAutorizacionPage = lazy(
  () =>
    import("./pages/authorization/IngresoAutorizacionPage/IngresoAutorizacionPage"),
);
const GestionSolicitudesCompensacionPage = lazy(
  () =>
    import("./pages/authorization/GestionSolicitudesCompensacionPage/GestionSolicitudesCompensacionPage"),
);

// Activity & Projects
const ActivityTrackingPage = lazy(
  () =>
    import("./pages/activityTracking/ActivityTrackingPage/ActivityTrackingPage"),
);
const ProjectManagementPage = lazy(
  () =>
    import("./pages/projectManagement/ProjectManagementPage/ProjectManagementPage"),
);
const EstimationCalculatorPage = lazy(
  () =>
    import("./pages/projectManagement/EstimationCalculatorPage/EstimationCalculatorPage"),
);

// Payroll
const PayrollDashboard = lazy(
  () => import("./pages/departments/Payroll/PayrollDashboard"),
);
const VacationPage = lazy(
  () => import("./pages/departments/Payroll/VacationPage"),
);
const DisabilityPage = lazy(
  () => import("./pages/departments/Payroll/DisabilityPage"),
);
const PayrollCalendarPage = lazy(
  () => import("./pages/departments/Payroll/PayrollCalendarPage"),
);
const SeverancePage = lazy(
  () => import("./pages/departments/Payroll/SeverancePage"),
);
const PaidLeavePage = lazy(
  () => import("./pages/departments/Payroll/PaidLeavePage"),
);
const CertificationsPage = lazy(
  () => import("./pages/departments/Payroll/CertificationsPage"),
);
const SocialSecurityPage = lazy(
  () => import("./pages/departments/Payroll/SocialSecurityPage"),
);

// Departments
const MarketingDashboard = lazy(
  () => import("./pages/departments/Marketing/MarketingDashboard"),
);
const HRDashboard = lazy(
  () => import("./pages/departments/HumanResources/HRDashboard"),
);

// 404
const NotFoundPage = lazy(() => import("./pages/NotFoundPage/NotFoundPage"));

// ─── Loading Fallback ─────────────────────────────────────────────────
const PageLoader = () => (
  <div className="page-loader">
    <div className="page-loader__container">
      <div className="page-loader__goggles">
        <div className="page-loader__ring page-loader__ring--outer" />
        <div className="page-loader__ring page-loader__ring--inner" />
        <div className="page-loader__center" />
      </div>
      <div className="page-loader__text">SYNAPTICA</div>
      <div className="page-loader__sub">Cargando sistema integral...</div>
    </div>
  </div>
);

/**
 * Helper component: wraps a page in Layout + ProtectedRoute.
 */
const Protected = ({ roles, children }) => {
  return (
    <ProtectedRoute
      allowedRoles={roles}
      element={<Layout>{children}</Layout>}
    />
  );
};

Protected.propTypes = {
  roles: PropTypes.arrayOf(PropTypes.string).isRequired,
  children: PropTypes.node.isRequired,
};

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ThemeProvider>
        <AuthProvider>
          <ConfigProvider>
            <ErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* ── Auth ─────────────────────────── */}
                  <Route path="/" element={<LoginPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route
                    path="/profile"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <ProfilePage />
                      </Protected>
                    }
                  />

                  {/* ── Home ─────────────────────────── */}
                  <Route
                    path="/home"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <HomePage />
                      </Protected>
                    }
                  />

                  {/* ── Extra Hours ──────────────────── */}
                  <Route
                    path="/app-menu"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <ExtraHoursMenu />
                      </Protected>
                    }
                  />
                  <Route
                    path="/add"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <AddExtrahour />
                      </Protected>
                    }
                  />
                  <Route
                    path="/reports"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <ReportsPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/ManagementExtraHour"
                    element={
                      <Protected roles={ROLE_GROUPS.ADMIN_ONLY}>
                        <UpdateDeleteApprovePage />
                      </Protected>
                    }
                  />

                  {/* ── Settings ─────────────────────── */}
                  <Route
                    path="/settings"
                    element={
                      <Protected roles={ROLE_GROUPS.SUPER_ONLY}>
                        <SettingsPage />
                      </Protected>
                    }
                  >
                    <Route
                      path="ExtraHoursSettings"
                      element={<ExtraHoursSettingsPage />}
                    />
                    <Route
                      path="EmployeeManagement"
                      element={<EmployeeManagementPage />}
                    />
                  </Route>

                  {/* ── Compensation & Authorization ─── */}
                  <Route
                    path="/compensaciones"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <CompensationHubPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/solicitud-compensacion"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <SolicitudCompensacionPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/autorizacion-ingreso"
                    element={
                      <Protected roles={ROLE_GROUPS.ADMIN_ONLY}>
                        <IngresoAutorizacionPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/gestion-compensacion"
                    element={
                      <Protected roles={ROLE_GROUPS.ADMIN_ONLY}>
                        <GestionSolicitudesCompensacionPage />
                      </Protected>
                    }
                  />

                  {/* ── Activity & Projects ──────────── */}
                  <Route
                    path="/activity-tracking"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <ActivityTrackingPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/projects"
                    element={
                      <Protected roles={ROLE_GROUPS.ADMIN_ONLY}>
                        <ProjectManagementPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/estimation-calculator"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <EstimationCalculatorPage />
                      </Protected>
                    }
                  />

                  {/* ── Payroll ──────────────────────── */}
                  <Route
                    path="/payroll"
                    element={
                      <Protected roles={ROLE_GROUPS.ADMIN_ONLY}>
                        <PayrollDashboard />
                      </Protected>
                    }
                  />
                  <Route
                    path="/payroll/vacation"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <VacationPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/payroll/disability"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <DisabilityPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/payroll/calendar"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <PayrollCalendarPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/payroll/extra-hours"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <UpdateDeleteApprovePage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/payroll/compensation"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <GestionSolicitudesCompensacionPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/payroll/severance"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <SeverancePage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/payroll/paid-leave"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <PaidLeavePage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/payroll/certifications"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <CertificationsPage />
                      </Protected>
                    }
                  />
                  <Route
                    path="/payroll/social-security"
                    element={
                      <Protected roles={ROLE_GROUPS.ALL}>
                        <SocialSecurityPage />
                      </Protected>
                    }
                  />

                  {/* ── Departments ──────────────────── */}
                  <Route
                    path="/marketing"
                    element={
                      <Protected roles={ROLE_GROUPS.ADMIN_ONLY}>
                        <MarketingDashboard />
                      </Protected>
                    }
                  />
                  <Route
                    path="/human-resources"
                    element={
                      <Protected roles={ROLE_GROUPS.ADMIN_ONLY}>
                        <HRDashboard />
                      </Protected>
                    }
                  />

                  {/* ── 404 Catch-all ────────────────── */}
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </ConfigProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
