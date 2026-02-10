import { useNavigate } from "react-router-dom";
import "./SocialSecurityPage.scss";
import {
  Shield,
  ArrowLeft,
  Users,
  Heart,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

const SocialSecurityPage = () => {
  const navigate = useNavigate();

  const stats = {
    employees: 120,
    upToDate: 115,
    pending: 5,
    lastPayment: "2026-01-05",
  };

  const contributions = [
    {
      type: "Salud (EPS)",
      entity: "Sura",
      rate: "12.5%",
      employerRate: "8.5%",
      employeeRate: "4%",
      status: "paid",
    },
    {
      type: "Pensión (AFP)",
      entity: "Porvenir",
      rate: "16%",
      employerRate: "12%",
      employeeRate: "4%",
      status: "paid",
    },
    {
      type: "Riesgos Laborales (ARL)",
      entity: "Positiva",
      rate: "0.522%",
      employerRate: "0.522%",
      employeeRate: "0%",
      status: "paid",
    },
    {
      type: "Caja de Compensación",
      entity: "Compensar",
      rate: "4%",
      employerRate: "4%",
      employeeRate: "0%",
      status: "paid",
    },
    {
      type: "ICBF",
      entity: "ICBF",
      rate: "3%",
      employerRate: "3%",
      employeeRate: "0%",
      status: "pending",
    },
    {
      type: "SENA",
      entity: "SENA",
      rate: "2%",
      employerRate: "2%",
      employeeRate: "0%",
      status: "pending",
    },
  ];

  return (
    <div className="social-security-page">
      <header className="page-header">
        <button className="back-button" onClick={() => navigate("/payroll")}>
          <ArrowLeft size={20} />
          <span>Volver a Nómina</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <Shield size={28} />
          </div>
          <div className="header-text">
            <h1>Seguridad Social</h1>
            <p>Aportes a salud, pensión y riesgos laborales</p>
          </div>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <Users size={24} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-value">{stats.employees}</span>
            <span className="stat-label">Empleados Activos</span>
          </div>
        </div>
        <div className="stat-card">
          <CheckCircle size={24} className="stat-icon success" />
          <div className="stat-info">
            <span className="stat-value">{stats.upToDate}</span>
            <span className="stat-label">Al Día</span>
          </div>
        </div>
        <div className="stat-card">
          <AlertTriangle size={24} className="stat-icon warning" />
          <div className="stat-info">
            <span className="stat-value">{stats.pending}</span>
            <span className="stat-label">Pendientes</span>
          </div>
        </div>
        <div className="stat-card">
          <Clock size={24} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-value">
              {new Date(stats.lastPayment).toLocaleDateString("es-CO")}
            </span>
            <span className="stat-label">Último Pago</span>
          </div>
        </div>
      </div>

      <div className="content-header">
        <h2>Aportes y Contribuciones</h2>
      </div>

      <div className="contributions-table">
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Entidad</th>
              <th>Tasa Total</th>
              <th>Empleador</th>
              <th>Empleado</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {contributions.map((item, index) => (
              <tr key={index}>
                <td className="type-cell">
                  <Heart size={16} />
                  <span>{item.type}</span>
                </td>
                <td>{item.entity}</td>
                <td className="rate-cell">{item.rate}</td>
                <td>{item.employerRate}</td>
                <td>{item.employeeRate}</td>
                <td>
                  <span className={`status-badge ${item.status}`}>
                    {item.status === "paid" ? (
                      <>
                        <CheckCircle size={14} /> Pagado
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={14} /> Pendiente
                      </>
                    )}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SocialSecurityPage;
