import "./App.scss";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ExtraHoursMenu from "./components/ExtraHoursMenu";
import LoginPage from "./pages/LoginPage";
import ReportsPage from "./pages/ReportsPage";
import ExtraHoursSettingsPage from "./pages/Settings/ExtraHoursSettingsPage";
import EmployeeManagementPage from "./pages/Settings/EmployeeManagementPage";
// import UpdateDeletePersonal from "./components/UpdateDeletePersonal/UpdateDeletePersonal";
import AddExtrahour from "./pages/AddExtrahour";
import UpdateDeleteApprovePage from "./pages/UpdateDeleteApprovePage";
import { AuthProvider } from "./utils/AuthProvider";
import { ConfigProvider } from "./utils/ConfigProvider";
import ProtectedRoute from "./components/ProtectedRoute";
import SettingsPage from "./pages/Settings/SettingsPage";
import Layout from "./components/Layout/Layout";
import SolicitudCompensacionPage from "./pages/SolicitudCompensacionPage";
import IngresoAutorizacionPage from "./pages/IngresoAutorizacionPage";
import GestionSolicitudesCompensacionPage from "./pages/GestionSolicitudesCompensacionPage";
import ActivityTrackingPage from "./pages/ActivityTrackingPage/ActivityTrackingPage";
import ProjectManagementPage from "./pages/ProjectManagementPage/ProjectManagementPage";
// Nuevos módulos
import PayrollDashboard from "./pages/Payroll/PayrollDashboard";
import VacationPage from "./pages/Payroll/VacationPage";
import DisabilityPage from "./pages/Payroll/DisabilityPage";
import PayrollCalendarPage from "./pages/Payroll/PayrollCalendarPage";
import MarketingDashboard from "./pages/Marketing/MarketingDashboard";
import HRDashboard from "./pages/HumanResources/HRDashboard";

function App() {
  return (
    <Router>
      <AuthProvider>
        <ConfigProvider>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/menu"
              element={
                <Layout>
                  <ExtraHoursMenu />
                </Layout>
              }
            />
            <Route
              path="/add"
              element={
                <ProtectedRoute
                  allowedRoles={["empleado", "manager", "superusuario"]}
                  element={
                    <Layout>
                      <AddExtrahour />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/reports"
              element={
                <ProtectedRoute
                  allowedRoles={["manager", "superusuario", "empleado"]}
                  element={
                    <Layout>
                      <ReportsPage />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/ManagementExtraHour"
              element={
                <ProtectedRoute
                  allowedRoles={["manager", "superusuario"]}
                  element={
                    <Layout>
                      <UpdateDeleteApprovePage />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute
                  allowedRoles={["superusuario"]}
                  element={
                    <Layout>
                      <SettingsPage />
                    </Layout>
                  }
                />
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
              {/* <Route
                path="UpdateDeletePersonal"
                element={<UpdateDeletePersonal />}
              /> */}
            </Route>
            <Route
              path="/solicitud-compensacion"
              element={
                <ProtectedRoute
                  allowedRoles={["empleado"]}
                  element={
                    <Layout>
                      <SolicitudCompensacionPage />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/autorizacion-ingreso"
              element={
                <ProtectedRoute
                  allowedRoles={["manager", "superusuario"]}
                  element={
                    <Layout>
                      <IngresoAutorizacionPage />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/gestion-compensacion"
              element={
                <ProtectedRoute
                  allowedRoles={["manager", "superusuario"]}
                  element={
                    <Layout>
                      <GestionSolicitudesCompensacionPage />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/activity-tracking"
              element={
                <ProtectedRoute
                  allowedRoles={["empleado", "manager", "superusuario"]}
                  element={
                    <Layout>
                      <ActivityTrackingPage />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/projects"
              element={
                <ProtectedRoute
                  allowedRoles={["manager", "superusuario"]}
                  element={
                    <Layout>
                      <ProjectManagementPage />
                    </Layout>
                  }
                />
              }
            />
            {/* Módulo de Nómina */}
            <Route
              path="/payroll"
              element={
                <ProtectedRoute
                  allowedRoles={["manager", "superusuario"]}
                  element={
                    <Layout>
                      <PayrollDashboard />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/payroll/vacation"
              element={
                <ProtectedRoute
                  allowedRoles={["empleado", "manager", "superusuario"]}
                  element={
                    <Layout>
                      <VacationPage />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/payroll/disability"
              element={
                <ProtectedRoute
                  allowedRoles={["empleado", "manager", "superusuario"]}
                  element={
                    <Layout>
                      <DisabilityPage />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/payroll/calendar"
              element={
                <ProtectedRoute
                  allowedRoles={["empleado", "manager", "superusuario"]}
                  element={
                    <Layout>
                      <PayrollCalendarPage />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/payroll/extra-hours"
              element={
                <ProtectedRoute
                  allowedRoles={["empleado", "manager", "superusuario"]}
                  element={
                    <Layout>
                      <UpdateDeleteApprovePage />
                    </Layout>
                  }
                />
              }
            />
            <Route
              path="/payroll/compensation"
              element={
                <ProtectedRoute
                  allowedRoles={["empleado", "manager", "superusuario"]}
                  element={
                    <Layout>
                      <GestionSolicitudesCompensacionPage />
                    </Layout>
                  }
                />
              }
            />
            {/* Módulo de Marketing */}
            <Route
              path="/marketing"
              element={
                <ProtectedRoute
                  allowedRoles={["manager", "superusuario"]}
                  element={
                    <Layout>
                      <MarketingDashboard />
                    </Layout>
                  }
                />
              }
            />
            {/* Módulo de Recursos Humanos */}
            <Route
              path="/human-resources"
              element={
                <ProtectedRoute
                  allowedRoles={["manager", "superusuario"]}
                  element={
                    <Layout>
                      <HRDashboard />
                    </Layout>
                  }
                />
              }
            />
          </Routes>
        </ConfigProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
