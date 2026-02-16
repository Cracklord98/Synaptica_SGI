import { useNavigate, Outlet, useLocation } from "react-router-dom";
import "./SettingsPage.scss";
import { Settings, Users, ArrowLeft, ArrowRight, Sparkles, Shield } from "lucide-react";

const SettingsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHub = location.pathname === "/settings" || location.pathname === "/settings/";

  const options = [
    {
      title: "Parámetros Horas Extra",
      description: "Configura límites, porcentajes y reglas de negocio para el cálculo de tiempo adicional.",
      icon: Settings,
      path: "/settings/ExtraHoursSettings",
      color: "slate",
      badge: "Negocio"
    },
    {
      title: "Gestión de Empleados",
      description: "Administra el directorio de colaboradores, roles y permisos de acceso al sistema.",
      icon: Users,
      path: "/settings/EmployeeManagement",
      color: "slate",
      badge: "Administración"
    }
  ];

  if (!isHub) {
    return <Outlet />;
  }

  return (
    <div className="settings-hub-container">
      <div className="hub-background">
        <div className="hub-gradient"></div>
        <div className="hub-glow"></div>
      </div>

      <div className="hub-content">
        <header className="hub-header">
          <button className="btn-back" onClick={() => navigate("/app-menu")}>
            <ArrowLeft size={20} />
            <span>Volver al Menú</span>
          </button>
          
          <div className="header-main">
            <div className="header-badge">
              <Sparkles size={14} />
              <span>Configuración Global</span>
            </div>
            <h1>Panel de Control del <span className="highlight">Sistema</span></h1>
            <p>
              Administra los parámetros fundamentales y la estructura organizacional 
              para garantizar la operatividad óptima de Synaptica SGI.
            </p>
          </div>
        </header>

        <div className="hub-grid">
          {options.map((option, index) => (
            <div 
              key={index} 
              className={`hub-card ${option.color}`}
              onClick={() => navigate(option.path)}
            >
              <div className="card-badge">{option.badge}</div>
              <div className="card-icon">
                <option.icon size={32} />
              </div>
              <div className="card-info">
                <h3>{option.title}</h3>
                <p>{option.description}</p>
              </div>
              <div className="card-action">
                <span>Configurar</span>
                <ArrowRight size={18} />
              </div>
            </div>
          ))}
        </div>

        <footer className="hub-footer">
          <div className="footer-pill">
            <Shield size={14} />
            <span>Configuración Segura</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default SettingsPage;
