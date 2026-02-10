import "./App.scss";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ExtraHoursMenu from "./components/features/extraHours/ExtraHoursMenu/ExtraHoursMenu";
import HomePage from "./pages/home/HomePage/HomePage";
import LoginPage from "./pages/auth/LoginPage/LoginPage";
import ReportsPage from "./pages/extraHours/ReportsPage/ReportsPage";
import ExtraHoursSettingsPage from "./pages/departments/Settings/ExtraHoursSettingsPage";
import EmployeeManagementPage from "./pages/departments/Settings/EmployeeManagementPage";
// import UpdateDeletePersonal from "./components/UpdateDeletePersonal/UpdateDeletePersonal";
import AddExtrahour from "./pages/extraHours/AddExtrahourPage/AddExtrahourPage";
import UpdateDeleteApprovePage from "./pages/extraHours/UpdateDeleteApprovePage/UpdateDeleteApprovePage";
import { AuthProvider } from "./providers/AuthProvider";
import { ConfigProvider } from "./providers/ConfigProvider";
import { ThemeProvider } from "./context/ThemeContext";
import ProtectedRoute from "./components/common/ProtectedRoute/ProtectedRoute";
import SettingsPage from "./pages/departments/Settings/SettingsPage";
import Layout from "./components/common/Layout/Layout";
import SolicitudCompensacionPage from "./pages/compensation/SolicitudCompensacionPage/SolicitudCompensacionPage";
import IngresoAutorizacionPage from "./pages/authorization/IngresoAutorizacionPage/IngresoAutorizacionPage";
import GestionSolicitudesCompensacionPage from "./pages/authorization/GestionSolicitudesCompensacionPage/GestionSolicitudesCompensacionPage";
import ActivityTrackingPage from "./pages/activityTracking/ActivityTrackingPage/ActivityTrackingPage";
import ProjectManagementPage from "./pages/projectManagement/ProjectManagementPage/ProjectManagementPage";
import EstimationCalculatorPage from "./pages/projectManagement/EstimationCalculatorPage/EstimationCalculatorPage";
// Nuevos módulos
import PayrollDashboard from "./pages/departments/Payroll/PayrollDashboard";
import VacationPage from "./pages/departments/Payroll/VacationPage";
import DisabilityPage from "./pages/departments/Payroll/DisabilityPage";
import PayrollCalendarPage from "./pages/departments/Payroll/PayrollCalendarPage";
import SeverancePage from "./pages/departments/Payroll/SeverancePage";
import PaidLeavePage from "./pages/departments/Payroll/PaidLeavePage";
import CertificationsPage from "./pages/departments/Payroll/CertificationsPage";
import SocialSecurityPage from "./pages/departments/Payroll/SocialSecurityPage";
import MarketingDashboard from "./pages/departments/Marketing/MarketingDashboard";
import HRDashboard from "./pages/departments/HumanResources/HRDashboard";

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <ConfigProvider>
            <Routes>
              <Route path="/" element={<LoginPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route
                path="/home"
                element={
                  <ProtectedRoute
                    allowedRoles={["empleado", "manager", "superusuario"]}
                    element={
                      <Layout>
                        <HomePage />
                      </Layout>
                    }
                  />
                }
              />
              <Route
                path="/app-menu"
                element={
                  <ProtectedRoute
                    allowedRoles={["empleado", "manager", "superusuario"]}
                    element={
                      <Layout>
                        <ExtraHoursMenu />
                      </Layout>
                    }
                  />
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
              <Route
                path="/estimation-calculator"
                element={
                  <ProtectedRoute
                    allowedRoles={["empleado", "manager", "superusuario"]}
                    element={
                      <Layout>
                        <EstimationCalculatorPage />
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
              <Route
                path="/payroll/severance"
                element={
                  <ProtectedRoute
                    allowedRoles={["empleado", "manager", "superusuario"]}
                    element={
                      <Layout>
                        <SeverancePage />
                      </Layout>
                    }
                  />
                }
              />
              <Route
                path="/payroll/paid-leave"
                element={
                  <ProtectedRoute
                    allowedRoles={["empleado", "manager", "superusuario"]}
                    element={
                      <Layout>
                        <PaidLeavePage />
                      </Layout>
                    }
                  />
                }
              />
              <Route
                path="/payroll/certifications"
                element={
                  <ProtectedRoute
                    allowedRoles={["empleado", "manager", "superusuario"]}
                    element={
                      <Layout>
                        <CertificationsPage />
                      </Layout>
                    }
                  />
                }
              />
              <Route
                path="/payroll/social-security"
                element={
                  <ProtectedRoute
                    allowedRoles={["empleado", "manager", "superusuario"]}
                    element={
                      <Layout>
                        <SocialSecurityPage />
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
      </ThemeProvider>
    </Router>
  );
}

export default App;
