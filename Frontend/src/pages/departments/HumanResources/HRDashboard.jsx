import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getAllVacancies, getAllCandidates, createVacancy, createCandidate } from "../../../api/hr.api";
import { getAllEmployees } from "../../../api/employee.api";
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
  X,
  Grid3X3,
  Pencil,
  Trash2,
  Info,
} from "lucide-react";

// Funciones de utilidad fuera del componente para evitar re-creación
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
  const badge = badges[status] || badges.open;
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
  const badge = badges[priority] || badges.medium;
  return (
    <span className={`priority-badge ${badge.class}`}>
      {badge.text}
    </span>
  );
};

const HRDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("vacancies");
  const [showVacancyModal, setShowVacancyModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [vacancyForm, setVacancyForm] = useState({
    title: "",
    department: "Tecnología",
    location: "Bogotá",
    type: "Tiempo Completo",
    salaryMin: "",
    salaryMax: "",
    priority: "medium",
  });
  const [editingVacancyId, setEditingVacancyId] = useState(null);
  const [vacancies, setVacancies] = useState([]);
  const [candidatesList, setCandidatesList] = useState([]);
  const [employees, setEmployees] = useState([]);
  // const [isLoading, setIsLoading] = useState(true);

  const fetchHRData = useCallback(async () => {
    // setIsLoading(true);
    try {
      const [vData, cData, eData] = await Promise.all([
        getAllVacancies(),
        getAllCandidates(),
        getAllEmployees()
      ]);
      setVacancies(vData);
      setCandidatesList(cData);
      setEmployees(eData);
    } catch (error) {
      console.error("Error fetching HR data:", error);
    } finally {
      // setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHRData();
  }, [fetchHRData]);

  const handleEditVacancy = (vacancy) => {
    setVacancyForm({
      title: vacancy.title,
      department: vacancy.department,
      location: vacancy.location,
      type: vacancy.type,
      salaryMin: vacancy.salary.min,
      salaryMax: vacancy.salary.max,
      priority: vacancy.priority
    });
    setEditingVacancyId(vacancy.id);
    setShowVacancyModal(true);
  };

  // Estado para Candidatos
  const [showCandidateModal, setShowCandidateModal] = useState(false);
  const [candidateForm, setCandidateForm] = useState({
    id: null,
    name: "",
    position: "",
    stage: "Postulación",
    rating: 0,
    source: "",
  });

  const handleEditCandidate = (candidate) => {
    setCandidateForm({ ...candidate });
    setShowCandidateModal(true);
  };

  const handleSaveCandidate = async (e) => {
    e.preventDefault();
    try {
      if (candidateForm.id) {
        // Edit logic would go here (PUT /api/hr/candidates/{id})
        // For now, let's just focus on Create to verify flow
      } else {
        const newCandidate = {
          ...candidateForm,
          rating: parseFloat(candidateForm.rating) || 0,
        };
        await createCandidate(newCandidate);
      }
      setShowCandidateModal(false);
      fetchHRData();
      setCandidateForm({ id: null, name: "", position: "", stage: "Postulación", rating: 0, source: "" });
    } catch (error) {
      alert("Error al guardar candidato: " + error.message);
    }
  };

  // KPIs de RRHH (Dinamizados)
  const hrKPIs = {
    openVacancies: vacancies.filter(v => v.status === "open").length,
    inProcess: candidatesList.length,
    hired: vacancies.filter(v => v.status === "closed").length,
    avgTimeToHire: 28, // Placeholder
  };

  const [draggedCandidate, setDraggedCandidate] = useState(null);

  const handleDragStart = (candidate) => {
    setDraggedCandidate(candidate);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add("drag-over");
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove("drag-over");
  };

  const handleDrop = (e, targetStage) => {
    e.preventDefault();
    e.currentTarget.classList.remove("drag-over");
    if (draggedCandidate && draggedCandidate.stage !== targetStage) {
      setCandidatesList(
        candidatesList.map((c) =>
          c.id === draggedCandidate.id ? { ...c, stage: targetStage } : c,
        ),
      );
    }
    setDraggedCandidate(null);
  };

  const handleSaveVacancy = async (e) => {
    e.preventDefault();
    
    const min = parseInt(vacancyForm.salaryMin) || 0;
    const max = parseInt(vacancyForm.salaryMax) || 0;

    if (max < min && max !== 0) {
      alert("El salario máximo no puede ser menor al mínimo");
      return;
    }

    try {
      if (editingVacancyId) {
        // Edit logic would go here
      } else {
        const newVacancy = {
          title: vacancyForm.title,
          department: vacancyForm.department,
          location: vacancyForm.location,
          type: vacancyForm.type,
          salaryMin: min,
          salaryMax: max,
          priority: vacancyForm.priority,
          status: "open"
        };
        await createVacancy(newVacancy);
      }
      setShowVacancyModal(false);
      fetchHRData();
      setVacancyForm({
        title: "",
        department: "Tecnología",
        location: "Bogotá",
        type: "Tiempo Completo",
        salaryMin: "",
        salaryMax: "",
        priority: "medium",
      });
      setEditingVacancyId(null);
    } catch (error) {
      alert("Error al guardar vacante: " + error.message);
    }
  };

  // Mapeo dinámico para Matriz 9Box
  const getBoxId = (performance, potential) => {
    if (performance === "high" && potential === "high") return "star";
    if (performance === "medium" && potential === "high") return "growth-potential";
    if (performance === "low" && potential === "high") return "future-star";
    if (performance === "high" && potential === "medium") return "key-player";
    if (performance === "medium" && potential === "medium") return "core-player";
    if (performance === "low" && potential === "medium") return "inconsistent";
    if (performance === "high" && potential === "low") return "solid-performer";
    if (performance === "medium" && potential === "low") return "average-performer";
    if (performance === "low" && potential === "low") return "underperformer";
    return "average-performer"; // Default
  };

  const talentMatrixData = employees.map(emp => ({
    id: emp.id,
    name: emp.name,
    position: emp.position,
    box: getBoxId(emp.performance, emp.potential)
  }));

  const getEmployeesInBox = (box) => {
    return talentMatrixData.filter((emp) => emp.box === box);
  };

  const filteredCandidates = candidatesList.filter(candidate => 
    candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    candidate.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

    const matrixRows = [
      { id: "high-potential", label: "Alto", boxes: boxConfig.slice(0, 3) },
      { id: "medium-potential", label: "Medio", boxes: boxConfig.slice(3, 6) },
      { id: "low-potential", label: "Bajo", boxes: boxConfig.slice(6, 9) },
    ];

    return (
      <div className="talent-matrix-container">
        <div className="matrix-header">
          <h2>Matriz de Talento 9-Box</h2>
          <p>Evaluación de desempeño vs. potencial del equipo</p>
        </div>

        <div className="matrix-wrapper">
          <div className="matrix-layout">
            {/* Y-axis title */}
            <div className="y-axis-title">
              <span>POTENCIAL</span>
            </div>

            {/* Render Rows */}
            {matrixRows.map((row, rowIndex) => (
              <React.Fragment key={row.id}>
                <div className="row-label" style={{ gridRow: rowIndex + 1, gridColumn: 2 }}>
                  {row.label}
                </div>
                {row.boxes.map((box, colIndex) => {
                  const employees = getEmployeesInBox(box.id);
                  return (
                    <div 
                      key={box.id} 
                      className={`matrix-box ${box.id}`} 
                      style={{ "--box-color": box.color, gridRow: rowIndex + 1, gridColumn: 3 + colIndex }}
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
                          <span className="more-employees">+{employees.length - 3} más</span>
                        )}
                      </div>
                      <div className="box-action">{box.action}</div>
                    </div>
                  );
                })}
              </React.Fragment>
            ))}

            {/* X-axis labels and title */}
            <div className="col-label" style={{ gridRow: 4, gridColumn: 3 }}>Bajo</div>
            <div className="col-label" style={{ gridRow: 4, gridColumn: 4 }}>Medio</div>
            <div className="col-label" style={{ gridRow: 4, gridColumn: 5 }}>Alto</div>

            <div className="x-axis-title" style={{ gridRow: 5, gridColumn: '2 / 6' }}>
              <span>DESEMPEÑO →</span>
            </div>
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
        <div className="matrix-legend-container" style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#0f172a' }}>
                <Info size={20} />
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Cómo leer esta matriz</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                    <h4 style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem' }}>Ejes de Evaluación</h4>
                    <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#334155', fontSize: '0.9rem', lineHeight: '1.6' }}>
                        <li><strong>Horizontal (Desempeño):</strong> Resultados actuales vs objetivos.</li>
                        <li><strong>Vertical (Potencial):</strong> Capacidad de crecimiento futuro.</li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '0.5rem' }}>Interpretación Clave</h4>
                     <ul style={{ margin: 0, paddingLeft: '1.2rem', color: '#334155', fontSize: '0.9rem', lineHeight: '1.6' }}>
                        <li><strong>Estrellas (Verde):</strong> Listos para promoción/retención crítica.</li>
                        <li><strong>Bajo Rendimiento (Rojo):</strong> Requieren plan de mejora inmediata.</li>
                    </ul>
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
              <button className="btn-primary" onClick={() => setShowVacancyModal(true)}>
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
                        <span className="stat-value">{vacancy.applicants || 0}</span>
                        <span className="stat-label">Postulantes</span>
                      </div>
                      <div className="stat">
                        <span className="stat-value">{vacancy.interviews || 0}</span>
                        <span className="stat-label">Entrevistas</span>
                      </div>
                      <div className="stat">
                        <span className="stat-value">
                          {formatCurrency(vacancy.salaryMin)} -{" "}
                          {formatCurrency(vacancy.salaryMax)}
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
                      <button 
                        className="btn-outline btn-sm"
                        onClick={() => handleEditVacancy(vacancy)}
                      >
                        Ver Detalle
                      </button>
                      <button 
                        className="btn-outline btn-sm"
                        onClick={() => {
                          setSearchTerm(vacancy.title);
                          setActiveTab("candidates");
                        }}
                      >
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
                  <input 
                    type="text" 
                    placeholder="Buscar candidato o cargo..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button className="clear-search" onClick={() => setSearchTerm("")}>
                      <X size={14} />
                    </button>
                  )}
                </div>
                <button className="btn-primary" onClick={() => {
                    setCandidateForm({ id: null, name: "", position: "", stage: "Postulación", rating: 0, source: "" });
                    setShowCandidateModal(true);
                }}>
                  <Plus size={18} />
                  Nuevo Candidato
                </button>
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
                const stageCandidates = filteredCandidates.filter(
                  (c) => c.stage === stage,
                );
                return (
                  <div
                    key={index}
                    className="pipeline-column"
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, stage)}
                  >
                    <div className="column-header">
                      <span className="column-title">{stage}</span>
                      <span className="column-count">
                        {stageCandidates.length}
                      </span>
                    </div>
                    <div className="column-content">
                      {stageCandidates.map((candidate) => (
                        <div
                          key={candidate.id}
                          className={`candidate-card ${draggedCandidate?.id === candidate.id ? "dragging" : ""}`}
                          draggable
                          onDragStart={() => handleDragStart(candidate)}
                        >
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
                            <div className="candidate-actions-mini">
                                <button title="Editar" className="action-btn edit" onClick={(e) => { e.stopPropagation(); handleEditCandidate(candidate); }}>
                                    <Pencil size={14} />
                                </button>
                                <button title="Eliminar" className="action-btn delete" onClick={(e) => {
                                    e.stopPropagation();
                                    if(window.confirm("¿Eliminar candidato?")) {
                                        setCandidatesList(candidatesList.filter(c => c.id !== candidate.id));
                                    }
                                }}>
                                    <Trash2 size={14} />
                                </button>
                            </div>
                          </div>
                        </div>
                      ))}
                      {stageCandidates.length === 0 && (
                        <div className="empty-column">
                          Arrastra candidatos aquí
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "matrix" && renderTalentMatrix()}
      </div>

      {showVacancyModal && (
        <div className="modal-overlay" onClick={() => setShowVacancyModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingVacancyId ? "Editar Vacante" : "Nueva Vacante"}</h2>
              <button className="close-button" onClick={() => setShowVacancyModal(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSaveVacancy}>
                <div className="form-group">
                  <label>Título del Cargo</label>
                  <input
                    type="text"
                    placeholder="Ej: Desarrollador Full Stack Senior"
                    value={vacancyForm.title}
                    onChange={(e) => setVacancyForm({ ...vacancyForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Departamento</label>
                    <select
                      value={vacancyForm.department}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, department: e.target.value })}
                    >
                      <option>Tecnología</option>
                      <option>Marketing</option>
                      <option>Finanzas</option>
                      <option>Producto</option>
                      <option>RRHH</option>
                      <option>Ventas</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Ubicación</label>
                    <select
                      value={vacancyForm.location}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, location: e.target.value })}
                    >
                      <option>Bogotá</option>
                      <option>Medellín</option>
                      <option>Cali</option>
                      <option>Remoto</option>
                      <option>Híbrido</option>
                    </select>
                  </div>
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Salario Mínimo (COP)</label>
                    <input
                      type="number"
                      placeholder="3000000"
                      value={vacancyForm.salaryMin}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, salaryMin: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Salario Máximo (COP)</label>
                    <input
                      type="number"
                      placeholder="6000000"
                      value={vacancyForm.salaryMax}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, salaryMax: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Tipo</label>
                    <select
                      value={vacancyForm.type}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, type: e.target.value })}
                    >
                      <option>Tiempo Completo</option>
                      <option>Medio Tiempo</option>
                      <option>Freelance</option>
                      <option>Practicante</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Prioridad</label>
                    <select
                      value={vacancyForm.priority}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, priority: e.target.value })}
                    >
                      <option value="high">Alta</option>
                      <option value="medium">Media</option>
                      <option value="low">Baja</option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={() => setShowVacancyModal(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn-submit">
                    Crear Vacante
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal Candidato */}
      {showCandidateModal && (
        <div className="modal-overlay" onClick={() => setShowCandidateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{candidateForm.id ? "Editar Candidato" : "Nuevo Candidato"}</h2>
              <button className="close-button" onClick={() => setShowCandidateModal(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSaveCandidate}>
                <div className="form-group">
                  <label>Nombre Completo</label>
                  <input
                    type="text"
                    required
                    value={candidateForm.name}
                    onChange={(e) => setCandidateForm({...candidateForm, name: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Cargo / Posición</label>
                  <input
                    type="text"
                    required
                    value={candidateForm.position}
                    onChange={(e) => setCandidateForm({...candidateForm, position: e.target.value})}
                  />
                </div>
                <div className="form-row-2">
                    <div className="form-group">
                        <label>Etapa</label>
                        <select
                            value={candidateForm.stage}
                            onChange={(e) => setCandidateForm({...candidateForm, stage: e.target.value})}
                        >
                            <option>Postulación</option>
                            <option>Entrevista RRHH</option>
                            <option>Prueba técnica</option>
                            <option>Entrevista técnica</option>
                            <option>Oferta</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Fuente</label>
                        <input
                            type="text"
                            placeholder="LinkedIn, Referido..."
                            value={candidateForm.source}
                            onChange={(e) => setCandidateForm({...candidateForm, source: e.target.value})}
                        />
                    </div>
                </div>
                <div className="form-group">
                    <label>Calificación (0-5)</label>
                    <input
                        type="number"
                        min="0"
                        max="5"
                        step="0.1"
                        value={candidateForm.rating}
                        onChange={(e) => setCandidateForm({...candidateForm, rating: e.target.value})}
                    />
                </div>
                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={() => setShowCandidateModal(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn-primary">
                    Guardar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HRDashboard;
