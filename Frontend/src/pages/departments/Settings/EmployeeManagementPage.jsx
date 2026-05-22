import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronUp, Info, HelpCircle, Sparkles, ArrowLeft } from "lucide-react";
import EmployeeManagement from "../../../components/features/employee/EmployeeManagement/EmployeeManagement";
import "./EmployeeManagementPage.scss";

const EmployeeManagementPage = () => {
  const navigate = useNavigate();
  const [showInstructions, setShowInstructions] = useState(false);

  return (
    <div className="employee-management-page">
      <button className="btn-back" onClick={() => navigate("/settings")}>
        <ArrowLeft size={18} />
        <span>Volver a Configuración</span>
      </button>

      <header className="page-header">
        <div className="header-badge">
          <Sparkles size={14} />
          <span>Gestión de Talento</span>
        </div>
        <h2 className="page-title">Administración de <span className="highlight">Personal</span></h2>
        <p className="page-subtitle">Configura el directorio de empleados, roles y acceso al sistema Synaptica SGI.</p>
        
        <button 
          className={`toggle-instructions ${showInstructions ? 'active' : ''}`}
          onClick={() => setShowInstructions(!showInstructions)}
        >
          {showInstructions ? <ChevronUp size={18} /> : <HelpCircle size={18} />}
          <span>{showInstructions ? "Ocultar Guía" : "Ver Guía de Uso"}</span>
        </button>
      </header>

      <div className="employee-management-container">
        {showInstructions && (
          <section className="employee-management-info animate-fade-in">
            <article className="info-card">
              <div className="card-header">
                <Info size={20} />
                <h3>Guía Rápida de Operación</h3>
              </div>
              <div className="card-body">
                <p>
                  Este módulo centraliza la gestión del capital humano. Sigue estas pautas para un registro eficiente:
                </p>
                <ul className="info-list">
                  <li>
                    <strong>Registro Automatizado:</strong> Al ingresar el nombre, el sistema generará el email corporativo automáticamente.
                  </li>
                  <li>
                    <strong>Jerarquía (Manager ID):</strong> Asocia a cada empleado con su supervisor directo para flujos de aprobación.
                  </li>
                  <li>
                    <strong>Roles de Acceso:</strong> Define el nivel de permisos según las responsabilidades del cargo.
                  </li>
                  <li>
                    <strong>Mantenimiento:</strong> Utiliza el buscador por ID para actualizaciones rápidas o eliminación segura.
                  </li>
                </ul>
                <div className="info-alert">
                  <strong>Importante:</strong> Los cambios en ID o Roles impactan directamente el acceso del usuario a los módulos autorizados.
                </div>
              </div>
            </article>
          </section>
        )}

        <section className="employee-management-form">
          <EmployeeManagement />
        </section>
      </div>
    </div>
  );
};

export default EmployeeManagementPage;
