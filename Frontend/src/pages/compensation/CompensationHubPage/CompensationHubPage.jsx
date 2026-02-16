import { useNavigate } from "react-router-dom";
import { FileText, Users, ArrowLeft, ArrowRight, Sparkles, Shield } from "lucide-react";
import "./CompensationHubPage.scss";

const CompensationHubPage = () => {
  const navigate = useNavigate();

  const options = [
    {
      title: "Solicitar Compensación",
      description: "Registra tu solicitud para días compensatorios o beneficios adicionales.",
      icon: FileText,
      path: "/solicitud-compensacion",
      color: "slate",
      badge: "Empleado"
    },
    {
      title: "Gestión de Compensaciones",
      description: "Revisión, aprobación y seguimiento de solicitudes de compensación del equipo.",
      icon: Users,
      path: "/gestion-compensacion",
      color: "slate",
      badge: "Administrativo"
    }
  ];

  return (
    <div className="compensation-hub-container">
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
              <span>Módulo de Compensaciones</span>
            </div>
            <h1>Centro de Gestión de <span className="highlight">Compensaciones</span></h1>
            <p>
              Administra y solicita beneficios compensatorios de manera centralizada, 
              asegurando la agilidad y transparencia en cada proceso.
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
                <span>Ingresar</span>
                <ArrowRight size={18} />
              </div>
            </div>
          ))}
        </div>

        <footer className="hub-footer">
          <div className="footer-pill">
            <Shield size={14} />
            <span>Acceso Seguro y Auditado</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default CompensationHubPage;
