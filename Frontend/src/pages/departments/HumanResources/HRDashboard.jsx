import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HRDashboard.scss";
import {
  Users,
  Briefcase,
  UserPlus,
  Search,
  ArrowLeft,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  Building,
  MapPin,
  TrendingUp,
  Star,
  Grid3X3,
} from "lucide-react";

const HRDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("vacancies");

  // KPIs de RRHH
  const hrKPIs = {
    openVacancies: 8,
    inProcess: 23,
    hired: 12,
    avgTimeToHire: 28,
  };

  // Vacantes
  const vacancies = [
    {
      id: 1,
      title: "Desarrollador Full Stack Senior",
      department: "Tecnología",
      location: "Bogotá",
      type: "Tiempo Completo",
      salary: { min: 8000000, max: 12000000 },
      status: "open",
      applicants: 45,
      interviews: 8,
      createdAt: "2026-01-05",
      priority: "high",
    },
    {
      id: 2,
      title: "Analista de Marketing Digital",
      department: "Marketing",
      location: "Remoto",
      type: "Tiempo Completo",
      salary: { min: 4500000, max: 6000000 },
      status: "open",
      applicants: 32,
      interviews: 5,
      createdAt: "2026-01-10",
      priority: "medium",
    },
    {
      id: 3,
      title: "Contador Junior",
      department: "Finanzas",
      location: "Medellín",
      type: "Tiempo Completo",
      salary: { min: 3000000, max: 4000000 },
      status: "in-process",
      applicants: 28,
      interviews: 12,
      createdAt: "2025-12-15",
      priority: "low",
    },
    {
      id: 4,
      title: "Diseñador UX/UI",
      department: "Producto",
      location: "Bogotá",
      type: "Tiempo Completo",
      salary: { min: 6000000, max: 9000000 },
      status: "closed",
      applicants: 56,
      interviews: 15,
      createdAt: "2025-11-20",
      priority: "high",
      hiredCandidate: "María López",
    },
  ];

  // Candidatos en proceso
  const candidates = [
    {
      id: 1,
      name: "Carlos Rodríguez",
      position: "Desarrollador Full Stack Senior",
      stage: "Entrevista técnica",
      rating: 4.5,
      source: "LinkedIn",
      appliedAt: "2026-01-12",
    },
    {
      id: 2,
      name: "Andrea Martínez",
      position: "Desarrollador Full Stack Senior",
      stage: "Entrevista RRHH",
      rating: 4.2,
      source: "Referido",
      appliedAt: "2026-01-14",
    },
    {
      id: 3,
      name: "Juan Pablo García",
      position: "Analista de Marketing Digital",
      stage: "Prueba técnica",
      rating: 3.8,
      source: "Computrabajo",
      appliedAt: "2026-01-15",
    },
  ];

  // Datos para Matriz 9Box
  const talentMatrixData = [
    // Alto potencial
    {
      id: 1,
      name: "María López",
      position: "Tech Lead",
      performance: "high",
      potential: "high",
      box: "star",
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      position: "Senior Developer",
      performance: "high",
      potential: "high",
      box: "star",
    },
    {
      id: 3,
      name: "Andrea Martínez",
      position: "Product Manager",
      performance: "medium",
      potential: "high",
      box: "growth-potential",
    },
    {
      id: 4,
      name: "Juan García",
      position: "UX Designer",
      performance: "low",
      potential: "high",
      box: "future-star",
    },
    // Potencial medio
    {
      id: 5,
      name: "Laura Sánchez",
      position: "QA Engineer",
      performance: "high",
      potential: "medium",
      box: "key-player",
    },
    {
      id: 6,
      name: "Pedro Ramírez",
      position: "DevOps",
      performance: "medium",
      potential: "medium",
      box: "core-player",
    },
    {
      id: 7,
      name: "Diana Torres",
      position: "Frontend Dev",
      performance: "low",
      potential: "medium",
      box: "inconsistent",
    },
    // Bajo potencial
    {
      id: 8,
      name: "Roberto Mejía",
      position: "Support Engineer",
      performance: "high",
      potential: "low",
      box: "solid-performer",
    },
    {
      id: 9,
      name: "Carmen Vélez",
      position: "Data Entry",
      performance: "medium",
      potential: "low",
      box: "average-performer",
    },
    {
      id: 10,
      name: "Miguel Ángel",
      position: "Junior Dev",
      performance: "low",
      potential: "low",
      box: "underperformer",
    },
  ];

  const getEmployeesInBox = (box) => {
    return talentMatrixData.filter((emp) => emp.box === box);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getStatusBadge = (status) => {
    const badges = {
      open: { class: "open", text: "Abierta", icon: AlertCircle },
      "in-process": { class: "in-process", text: "En Proceso", icon: Clock },
      closed: { class: "closed", text: "Cerrada", icon: CheckCircle },
    };
    const badge = badges[status];
    const Icon = badge.icon;
    return (
      <span className={`status-badge ${badge.class}`}>
        <Icon size={14} />
        {badge.text}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const badges = {
      high: { class: "high", text: "Alta" },
      medium: { class: "medium", text: "Media" },
      low: { class: "low", text: "Baja" },
    };
    return (
      <span className={`priority-badge ${badges[priority].class}`}>
        {badges[priority].text}
      </span>
    );
  };

  const renderTalentMatrix = () => {
    const boxConfig = [
      // Fila superior (alto potencial)
      {
        id: "future-star",
        label: "Enigma / Futuro Estrella",
        color: "#f59e0b",
        action: "Desarrollar & Evaluar",
      },
      {
        id: "growth-potential",
        label: "Alto Potencial",
        color: "#8b5cf6",
        action: "Desarrollar & Promover",
      },
      {
        id: "star",
        label: "Estrella",
        color: "#10b981",
        action: "Retener & Promover",
      },
      // Fila media (potencial medio)
      {
        id: "inconsistent",
        label: "Inconsistente",
        color: "#f97316",
        action: "Coaching & Seguimiento",
      },
      {
        id: "core-player",
        label: "Jugador Clave",
        color: "#3b82f6",
        action: "Desarrollar",
      },
      {
        id: "key-player",
        label: "Alto Desempeño",
        color: "#06b6d4",
        action: "Retener & Reconocer",
      },
      // Fila inferior (bajo potencial)
      {
        id: "underperformer",
        label: "Bajo Rendimiento",
        color: "#ef4444",
        action: "Plan de Mejora / Salida",
      },
      {
        id: "average-performer",
        label: "Efectivo",
        color: "#64748b",
        action: "Mantener & Evaluar",
      },
      {
        id: "solid-performer",
        label: "Sólido Contribuidor",
        color: "#22c55e",
        action: "Reconocer & Mantener",
      },
    ];

    return (
      <div className="talent-matrix-container">
        <div className="matrix-header">
          <h2>Matriz de Talento 9-Box</h2>
          <p>Evaluación de desempeño vs. potencial del equipo</p>
        </div>

        <div className="matrix-wrapper">
          <div className="axis-label y-axis">
            <span>POTENCIAL</span>
            <div className="axis-markers">
              <span>Alto</span>
              <span>Medio</span>
              <span>Bajo</span>
            </div>
          </div>

          <div className="matrix-grid">
            {boxConfig.map((box) => {
              const employees = getEmployeesInBox(box.id);
              return (
                <div
                  key={box.id}
                  className={`matrix-box ${box.id}`}
                  style={{ "--box-color": box.color }}
                >
                  <div className="box-header">
                    <span className="box-label">{box.label}</span>
                    <span className="box-count">{employees.length}</span>
                  </div>
                  <div className="box-employees">
                    {employees.slice(0, 3).map((emp) => (
                      <div key={emp.id} className="employee-chip">
                        <span className="emp-name">{emp.name}</span>
                        <span className="emp-position">{emp.position}</span>
                      </div>
                    ))}
                    {employees.length > 3 && (
                      <span className="more-employees">
                        +{employees.length - 3} más
                      </span>
                    )}
                  </div>
                  <div className="box-action">{box.action}</div>
                </div>
              );
            })}
          </div>

          <div className="axis-label x-axis">
            <div className="axis-markers">
              <span>Bajo</span>
              <span>Medio</span>
              <span>Alto</span>
            </div>
            <span>DESEMPEÑO</span>
          </div>
        </div>

        <div className="matrix-summary">
          <div className="summary-card stars">
            <Star size={20} />
            <div className="summary-content">
              <span className="summary-value">
                {getEmployeesInBox("star").length}
              </span>
              <span className="summary-label">Estrellas</span>
            </div>
          </div>
          <div className="summary-card potential">
            <TrendingUp size={20} />
            <div className="summary-content">
              <span className="summary-value">
                {getEmployeesInBox("growth-potential").length +
                  getEmployeesInBox("future-star").length}
              </span>
              <span className="summary-label">Alto Potencial</span>
            </div>
          </div>
          <div className="summary-card risk">
            <AlertCircle size={20} />
            <div className="summary-content">
              <span className="summary-value">
                {getEmployeesInBox("underperformer").length +
                  getEmployeesInBox("inconsistent").length}
              </span>
              <span className="summary-label">Requieren Atención</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="hr-dashboard">
      <header className="page-header">
        <button className="back-button" onClick={() => navigate("/home")}>
          <ArrowLeft size={20} />
          <span>Volver al menú</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <Users size={28} />
          </div>
          <div className="header-text">
            <h1>Recursos Humanos</h1>
            <p>Gestión de vacantes, contratación y análisis de talento</p>
          </div>
        </div>
      </header>

      {/* KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <Briefcase size={24} className="kpi-icon" />
          <div className="kpi-content">
            <span className="kpi-value">{hrKPIs.openVacancies}</span>
            <span className="kpi-label">Vacantes Abiertas</span>
          </div>
        </div>
        <div className="kpi-card">
          <Clock size={24} className="kpi-icon" />
          <div className="kpi-content">
            <span className="kpi-value">{hrKPIs.inProcess}</span>
            <span className="kpi-label">Candidatos en Proceso</span>
          </div>
        </div>
        <div className="kpi-card">
          <UserPlus size={24} className="kpi-icon" />
          <div className="kpi-content">
            <span className="kpi-value">{hrKPIs.hired}</span>
            <span className="kpi-label">Contratados (Este Mes)</span>
          </div>
        </div>
        <div className="kpi-card">
          <Calendar size={24} className="kpi-icon" />
          <div className="kpi-content">
            <span className="kpi-value">{hrKPIs.avgTimeToHire} días</span>
            <span className="kpi-label">Tiempo Promedio Contratación</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="content-tabs">
        <button
          className={`tab ${activeTab === "vacancies" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("vacancies");
          }}
        >
          <Briefcase size={18} />
          Vacantes
        </button>
        <button
          className={`tab ${activeTab === "candidates" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("candidates");
          }}
        >
          <Users size={18} />
          Candidatos
        </button>
        <button
          className={`tab ${activeTab === "matrix" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("matrix");
          }}
        >
          <Grid3X3 size={18} />
          Matriz 9-Box
        </button>
      </div>

      {/* Contenido */}
      <div className="tab-content">
        {activeTab === "vacancies" && (
          <div className="vacancies-section">
            <div className="section-header">
              <h2>Gestión de Vacantes</h2>
              <button className="btn-primary">
                <Plus size={18} />
                Nueva Vacante
              </button>
            </div>

            <div className="vacancies-list">
              {vacancies.map((vacancy) => (
                <div key={vacancy.id} className="vacancy-card">
                  <div className="vacancy-header">
                    <div className="vacancy-title">
                      <h3>{vacancy.title}</h3>
                      <div className="vacancy-meta">
                        <span>
                          <Building size={14} />
                          {vacancy.department}
                        </span>
                        <span>
                          <MapPin size={14} />
                          {vacancy.location}
                        </span>
                      </div>
                    </div>
                    <div className="vacancy-badges">
                      {getStatusBadge(vacancy.status)}
                      {getPriorityBadge(vacancy.priority)}
                    </div>
                  </div>

                  <div className="vacancy-body">
                    <div className="vacancy-stats">
                      <div className="stat">
                        <span className="stat-value">{vacancy.applicants}</span>
                        <span className="stat-label">Postulantes</span>
                      </div>
                      <div className="stat">
                        <span className="stat-value">{vacancy.interviews}</span>
                        <span className="stat-label">Entrevistas</span>
                      </div>
                      <div className="stat">
                        <span className="stat-value">
                          {formatCurrency(vacancy.salary.min)} -{" "}
                          {formatCurrency(vacancy.salary.max)}
                        </span>
                        <span className="stat-label">Rango Salarial</span>
                      </div>
                    </div>

                    {vacancy.hiredCandidate && (
                      <div className="hired-info">
                        <CheckCircle size={16} />
                        <span>Contratado: {vacancy.hiredCandidate}</span>
                      </div>
                    )}
                  </div>

                  <div className="vacancy-footer">
                    <span className="created-date">
                      Publicada:{" "}
                      {new Date(vacancy.createdAt).toLocaleDateString("es-CO")}
                    </span>
                    <div className="vacancy-actions">
                      <button className="btn-outline btn-sm">
                        Ver Detalle
                      </button>
                      <button className="btn-outline btn-sm">
                        Ver Candidatos
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "candidates" && (
          <div className="candidates-section">
            <div className="section-header">
              <h2>Candidatos en Proceso</h2>
              <div className="header-actions">
                <div className="search-box">
                  <Search size={18} />
                  <input type="text" placeholder="Buscar candidato..." />
                </div>
              </div>
            </div>

            <div className="candidates-pipeline">
              {[
                "Postulación",
                "Entrevista RRHH",
                "Prueba técnica",
                "Entrevista técnica",
                "Oferta",
              ].map((stage, index) => {
                const stageCandidates = candidates.filter(
                  (c) => c.stage === stage,
                );
                return (
                  <div key={index} className="pipeline-column">
                    <div className="column-header">
                      <span className="column-title">{stage}</span>
                      <span className="column-count">
                        {stageCandidates.length}
                      </span>
                    </div>
                    <div className="column-content">
                      {stageCandidates.map((candidate) => (
                        <div key={candidate.id} className="candidate-card">
                          <div className="candidate-avatar">
                            {candidate.name.charAt(0)}
                          </div>
                          <div className="candidate-info">
                            <h4>{candidate.name}</h4>
                            <p>{candidate.position}</p>
                            <div className="candidate-meta">
                              <span className="rating">
                                <Star size={12} />
                                {candidate.rating}
                              </span>
                              <span className="source">{candidate.source}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "matrix" && renderTalentMatrix()}
      </div>
    </div>
  );
};

export default HRDashboard;
