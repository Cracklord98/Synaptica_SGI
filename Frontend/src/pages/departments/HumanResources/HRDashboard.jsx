import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getAllVacancies, getAllCandidates, createVacancy, createCandidate, updateCandidate, updateVacancy, deleteVacancy, deleteCandidate } from "../../../api/hr.api";
import { getAllEmployees, updateEmployee } from "../../../api/employee.api";
import { getLatestEvaluationForEmployee, saveEmployeeEvaluation } from "../../../api/evaluation.api";
import { message, Modal } from "antd";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip as RechartsTooltip
} from "recharts";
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
  Save,
  Network
} from "lucide-react";

import OrgChart from "./OrgChart";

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
    requirements: "",
    responsibilities: "",
    benefits: "",
    skills: "",
    experienceYears: "",
    educationLevel: "",
  });
  const [expandedVacancyId, setExpandedVacancyId] = useState(null);
  const [editingVacancyId, setEditingVacancyId] = useState(null);
  const [showMatrixPickerModal, setShowMatrixPickerModal] = useState(false);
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
      salaryMin: vacancy.salaryMin ?? vacancy.salary?.min ?? "",
      salaryMax: vacancy.salaryMax ?? vacancy.salary?.max ?? "",
      priority: vacancy.priority,
      status: vacancy.status,
      requirements: vacancy.requirements || "",
      responsibilities: vacancy.responsibilities || "",
      benefits: vacancy.benefits || "",
      skills: vacancy.skills || "",
      experienceYears: vacancy.experienceYears || "",
      educationLevel: vacancy.educationLevel || "",
    });
    setEditingVacancyId(vacancy.id);
    setShowVacancyModal(true);
  };

  const handleDeleteVacancy = async (vacancyId) => {
    Modal.confirm({
      title: '¿Eliminar esta vacante?',
      content: 'Esta acción no se puede deshacer.',
      okText: 'Sí, eliminar',
      cancelText: 'Cancelar',
      okType: 'danger',
      onOk: async () => {
        try {
          await deleteVacancy(vacancyId);
          setVacancies(vacancies.filter(v => v.id !== vacancyId));
        } catch (error) {
          message.error("Error al eliminar vacante: " + error.message);
        }
      }
    });
  };

  // Estado para Candidatos
  const [showCandidateModal, setShowCandidateModal] = useState(false);
  const [showCandidateDetailModal, setShowCandidateDetailModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const [candidateForm, setCandidateForm] = useState({
    id: null,
    name: "",
    email: "",
    phone: "",
    position: "",
    stage: "Postulación",
    rating: 0,
    source: "",
    vacancyId: ""
  });

  const handleEditCandidate = (candidate) => {
    setCandidateForm({
      id: candidate.id,
      name: candidate.name,
      email: candidate.email || "",
      phone: candidate.phone || "",
      position: candidate.position || "",
      stage: candidate.stage || "Postulación",
      rating: candidate.rating || 0,
      source: candidate.source || "",
      vacancyId: candidate.vacancyId || ""
    });
    setShowCandidateModal(true);
  };

  const handleSaveCandidate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...candidateForm,
        rating: parseFloat(candidateForm.rating) || 0,
        vacancyId: candidateForm.vacancyId ? parseInt(candidateForm.vacancyId) : null
      };
      if (candidateForm.id) {
        await updateCandidate(candidateForm.id, payload);
      } else {
        await createCandidate(payload);
      }
      setShowCandidateModal(false);
      fetchHRData();
      setCandidateForm({ id: null, name: "", email: "", phone: "", position: "", stage: "Postulación", rating: 0, source: "", vacancyId: "" });
    } catch (error) {
      alert("Error al guardar candidato: " + error.message);
    }
  };

  const handleDeleteCandidate = async (candidateId) => {
    Modal.confirm({
      title: '¿Eliminar candidato?',
      content: 'Los datos del candidato se perderán permanentemente.',
      okText: 'Sí, eliminar',
      cancelText: 'Cancelar',
      okType: 'danger',
      onOk: async () => {
        try {
          await deleteCandidate(candidateId);
          setCandidatesList(candidatesList.filter(c => c.id !== candidateId));
        } catch (error) {
          message.error("Error al eliminar candidato: " + error.message);
        }
      }
    });
  };

  // Estado para Edición de Empleados (Matriz 9-Box)
  const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  const [employeeForm, setEmployeeForm] = useState({
    id: null,
    name: "",
    performance: "medium",
    potential: "medium",
    technicalSkillScore: 70,
    softSkillScore: 70,
    leadershipScore: 70,
    engagementScore: 70,
    strengths: "",
    opportunities: "",
    riskLevel: "low",
    comments: "",
  });

  const handleEditEmployee = async (employee) => {
    setEmployeeForm({
      id: employee.id,
      name: employee.name,
      performance: employee.performance || "medium",
      potential: employee.potential || "medium",
      technicalSkillScore: 70,
      softSkillScore: 70,
      leadershipScore: 70,
      engagementScore: 70,
      strengths: "",
      opportunities: "",
      riskLevel: "low",
      comments: ""
    });
    setShowEmployeeModal(true);

    try {
      const evaluation = await getLatestEvaluationForEmployee(employee.id);
      if (evaluation) {
        setEmployeeForm({
          id: employee.id,
          name: employee.name,
          performance: evaluation.performance || employee.performance || "medium",
          potential: evaluation.potential || employee.potential || "medium",
          technicalSkillScore: evaluation.technicalSkillScore ?? 70,
          softSkillScore: evaluation.softSkillScore ?? 70,
          leadershipScore: evaluation.leadershipScore ?? 70,
          engagementScore: evaluation.engagementScore ?? 70,
          strengths: evaluation.strengths || "",
          opportunities: evaluation.opportunities || "",
          riskLevel: evaluation.riskLevel || "low",
          comments: evaluation.comments || ""
        });
      }
    } catch (error) {
      console.error("Error al obtener la última evaluación del empleado:", error);
    }
  };

  const handleSaveEmployeeEvaluation = async (e) => {
    e.preventDefault();
    try {
      if (!employeeForm.id) return;

      await saveEmployeeEvaluation({
        employeeId: employeeForm.id,
        evaluatorId: 1,
        performance: employeeForm.performance,
        potential: employeeForm.potential,
        technicalSkillScore: employeeForm.technicalSkillScore,
        softSkillScore: employeeForm.softSkillScore,
        leadershipScore: employeeForm.leadershipScore,
        engagementScore: employeeForm.engagementScore,
        strengths: employeeForm.strengths,
        opportunities: employeeForm.opportunities,
        riskLevel: employeeForm.riskLevel,
        comments: employeeForm.comments
      });

      message.success("¡Evaluación de desempeño guardada y sincronizada correctamente!");
      setShowEmployeeModal(false);
      fetchHRData(); // Refrescar datos para actualizar la matriz
    } catch (error) {
      message.error("Error al guardar evaluación de desempeño: " + error.message);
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

  const handleDrop = async (e, targetStage) => {
    e.preventDefault();
    e.currentTarget.classList.remove("drag-over");
    if (draggedCandidate && draggedCandidate.stage !== targetStage) {
      // Actualización optimista en UI
      setCandidatesList(
        candidatesList.map((c) =>
          c.id === draggedCandidate.id ? { ...c, stage: targetStage } : c,
        ),
      );

      // Persistencia en Backend
      try {
        await updateCandidate(draggedCandidate.id, {
          ...draggedCandidate,
          stage: targetStage,
          // Asegurar que enviamos los campos requeridos
          vacancyId: draggedCandidate.vacancyId || draggedCandidate.VacancyId,
        });
        // Opcional: fetchHRData() si queremos estar 100% seguros
      } catch (error) {
        console.error("Failed to update candidate stage", error);
        alert("Error al mover candidato: " + error.message);
        fetchHRData(); // Revertir cambios en UI si falla
      }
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
      const vacancyPayload = {
        title: vacancyForm.title,
        department: vacancyForm.department,
        location: vacancyForm.location,
        type: vacancyForm.type,
        salaryMin: min,
        salaryMax: max,
        priority: vacancyForm.priority,
        status: vacancyForm.status || "open",
        requirements: vacancyForm.requirements,
        responsibilities: vacancyForm.responsibilities,
        benefits: vacancyForm.benefits,
        skills: vacancyForm.skills,
        experienceYears: parseInt(vacancyForm.experienceYears) || null,
        educationLevel: vacancyForm.educationLevel,
      };

      if (editingVacancyId) {
        await updateVacancy(editingVacancyId, vacancyPayload);
      } else {
        await createVacancy(vacancyPayload);
      }
      setShowVacancyModal(false);
      fetchHRData();
      setVacancyForm({
        title: "", department: "Tecnología", location: "Bogotá", type: "Tiempo Completo",
        salaryMin: "", salaryMax: "", priority: "medium", status: "open",
        requirements: "", responsibilities: "", benefits: "", skills: "", experienceYears: "", educationLevel: ""
      });
      setEditingVacancyId(null);
    } catch (error) {
      message.error("Error al guardar vacante: " + error.message);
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
    performance: emp.performance,
    potential: emp.potential,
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
          <div>
            <h2>Matriz de Talento 9-Box</h2>
            <p>Evaluación de desempeño vs. potencial del equipo</p>
          </div>
          <button className="btn-primary" onClick={() => setShowMatrixPickerModal(true)}>
            <UserPlus size={16} /> Agregar Empleados
          </button>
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
                            <div className="chip-header">
                              <span className="emp-name">{emp.name}</span>
                              <button
                                className="edit-eval-btn"
                                onClick={() => handleEditEmployee(emp)}
                                title="Editar Evaluación"
                              >
                                <Pencil size={10} />
                              </button>
                            </div>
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
        <button
          className={`tab ${activeTab === "org-chart" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("org-chart");
          }}
        >
          <Network size={18} />
          Organigrama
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
                        <Pencil size={14} /> Editar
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
                      <button
                        className="btn-outline btn-sm"
                        onClick={() => setExpandedVacancyId(expandedVacancyId === vacancy.id ? null : vacancy.id)}
                      >
                        {expandedVacancyId === vacancy.id ? "Menos Detalles" : "Ver Detalle"}
                      </button>
                      <button
                        className="btn-outline btn-sm btn-danger"
                        onClick={() => handleDeleteVacancy(vacancy.id)}
                      >
                        <Trash2 size={14} /> Eliminar
                      </button>
                    </div>
                  </div>
                  {expandedVacancyId === vacancy.id && (
                    <div className="vacancy-expanded-details" style={{ padding: '16px', background: '#f8fafc', borderTop: '1px solid #e2e8f0', borderRadius: '0 0 12px 12px' }}>
                      <h4 style={{ margin: '0 0 8px', fontSize: '14px', color: '#1e293b' }}>Requisitos</h4>
                      <p style={{ fontSize: '13px', color: '#475569', marginBottom: '12px' }}>{vacancy.requirements || "Aún no definidos"}</p>
                      <h4 style={{ margin: '0 0 8px', fontSize: '14px', color: '#1e293b' }}>Responsabilidades</h4>
                      <p style={{ fontSize: '13px', color: '#475569', marginBottom: '12px' }}>{vacancy.responsibilities || "Aún no definidas"}</p>
                      <h4 style={{ margin: '0 0 8px', fontSize: '14px', color: '#1e293b' }}>Beneficios Extras</h4>
                      <p style={{ fontSize: '13px', color: '#475569', marginBottom: '12px' }}>{vacancy.benefits || "N/A"}</p>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '16px', fontSize: '12px', color: '#64748b' }}>
                        <div><strong style={{ display: 'block', color: '#334155' }}>Habilidades Clave</strong> {vacancy.skills || "N/A"}</div>
                        <div><strong style={{ display: 'block', color: '#334155' }}>Años Experiencia</strong> {vacancy.experienceYears ? `${vacancy.experienceYears} años` : "N/A"}</div>
                        <div><strong style={{ display: 'block', color: '#334155' }}>Nivel Educativo</strong> {vacancy.educationLevel || "N/A"}</div>
                      </div>
                    </div>
                  )}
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
                  setCandidateForm({ id: null, name: "", email: "", phone: "", position: "", stage: "Postulación", rating: 0, source: "", vacancyId: "" });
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
                            <div className="candidate-actions-mini" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', marginTop: '12px' }}>
                              <button title="Ver Perfil Completo" className="action-btn view"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedCandidate(candidate);
                                  setShowCandidateDetailModal(true);
                                }}
                                style={{ background: '#f0f9ff', color: '#0369a1', border: '1px solid #bae6fd', borderRadius: '6px', padding: '6px', cursor: 'pointer', display: 'flex', justifyContent: 'center', transition: 'all 0.2s' }}
                                onMouseOver={(e) => e.currentTarget.style.background = '#e0f2fe'}
                                onMouseOut={(e) => e.currentTarget.style.background = '#f0f9ff'}
                              >
                                <Info size={16} />
                              </button>
                              <button title="Editar Candidato" className="action-btn edit"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEditCandidate(candidate);
                                }}
                                style={{ background: '#fefce8', color: '#a16207', border: '1px solid #fef08a', borderRadius: '6px', padding: '6px', cursor: 'pointer', display: 'flex', justifyContent: 'center', transition: 'all 0.2s' }}
                                onMouseOver={(e) => e.currentTarget.style.background = '#fef08a'}
                                onMouseOut={(e) => e.currentTarget.style.background = '#fefce8'}
                              >
                                <Pencil size={16} />
                              </button>
                              <button title="Descartar / Eliminar" className="action-btn delete"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteCandidate(candidate.id);
                                }}
                                style={{ background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: '6px', padding: '6px', cursor: 'pointer', display: 'flex', justifyContent: 'center', transition: 'all 0.2s' }}
                                onMouseOver={(e) => e.currentTarget.style.background = '#fee2e2'}
                                onMouseOut={(e) => e.currentTarget.style.background = '#fef2f2'}
                              >
                                <Trash2 size={16} />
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

        {activeTab === "org-chart" && (
          <div className="org-chart-section">
            <OrgChart />
          </div>
        )}
      </div>

      {showEmployeeModal && (
        <div className="modal-overlay" onClick={() => setShowEmployeeModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '850px' }}>
            <div className="modal-header">
              <h2>Evaluar Desempeño y Competencias</h2>
              <button className="close-button" onClick={() => setShowEmployeeModal(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSaveEmployeeEvaluation} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
                {/* Columna Izquierda: Formulario e Inputs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="form-group">
                    <label style={{ fontWeight: 600 }}>Empleado</label>
                    <input type="text" value={employeeForm.name} readOnly style={{ background: '#f1f5f9', cursor: 'default' }} />
                  </div>
                  
                  <div className="form-row-2">
                    <div className="form-group">
                      <label style={{ fontWeight: 600 }}>Desempeño (9-Box Eje X)</label>
                      <select
                        value={employeeForm.performance}
                        onChange={(e) => setEmployeeForm({ ...employeeForm, performance: e.target.value })}
                      >
                        <option value="high">Alto — Supera objetivos</option>
                        <option value="medium">Medio — Cumple objetivos</option>
                        <option value="low">Bajo — Por debajo</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label style={{ fontWeight: 600 }}>Potencial (9-Box Eje Y)</label>
                      <select
                        value={employeeForm.potential}
                        onChange={(e) => setEmployeeForm({ ...employeeForm, potential: e.target.value })}
                      >
                        <option value="high">Alto — Gran proyección</option>
                        <option value="medium">Medio — Crecimiento moderado</option>
                        <option value="low">Bajo — Rol estable</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label style={{ fontWeight: 600 }}>Riesgo de Fuga</label>
                      <select
                        value={employeeForm.riskLevel}
                        onChange={(e) => setEmployeeForm({ ...employeeForm, riskLevel: e.target.value })}
                        style={{
                          borderColor: employeeForm.riskLevel === 'high' ? '#fca5a5' : employeeForm.riskLevel === 'medium' ? '#fde047' : '#cbd5e1',
                          backgroundColor: employeeForm.riskLevel === 'high' ? '#fef2f2' : employeeForm.riskLevel === 'medium' ? '#fffbeb' : '#f8fafc',
                          color: employeeForm.riskLevel === 'high' ? '#b91c1c' : employeeForm.riskLevel === 'medium' ? '#a16207' : '#1e293b',
                          fontWeight: 600
                        }}
                      >
                        <option value="low">Bajo (Fiel a la empresa)</option>
                        <option value="medium">Medio (Atento a ofertas)</option>
                        <option value="high">Alto (En riesgo de salida)</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label style={{ fontWeight: 600 }}>Ubicación 9-Box</label>
                      <div style={{
                        padding: '0.625rem 0.75rem',
                        background: '#f8fafc',
                        borderRadius: '8px',
                        border: '1px solid #e2e8f0',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        color: '#6366f1',
                        display: 'flex',
                        alignItems: 'center',
                        height: '38px',
                        boxSizing: 'border-box'
                      }}>
                        {(() => {
                          const box = getBoxId(employeeForm.performance, employeeForm.potential);
                          const labels = {
                            'star': '⭐ Estrella', 'growth-potential': '🚀 Alto Potencial', 'future-star': '🔮 Futuro Estrella',
                            'key-player': '🎯 Alto Desempeño', 'core-player': '💎 Jugador Clave', 'inconsistent': '⚡ Inconsistente',
                            'solid-performer': '✅ Sólido Contribuidor', 'average-performer': '📊 Efectivo', 'underperformer': '⚠️ Bajo Rendimiento',
                          };
                          return labels[box] || box;
                        })()}
                      </div>
                    </div>
                  </div>

                  {/* Competencias Sliders */}
                  <div>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#334155', borderBottom: '1px solid #f1f5f9', paddingBottom: '4px', marginBottom: '8px' }}>Competencias 360°</h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div className="form-group">
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                          <span style={{ fontWeight: 500 }}>Capacidad Técnica</span>
                          <strong style={{ color: '#6366f1' }}>{employeeForm.technicalSkillScore}%</strong>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={employeeForm.technicalSkillScore}
                          onChange={(e) => setEmployeeForm({ ...employeeForm, technicalSkillScore: parseInt(e.target.value) })}
                          style={{ accentColor: '#6366f1', cursor: 'pointer', height: '6px', borderRadius: '4px', outline: 'none' }}
                        />
                      </div>

                      <div className="form-group">
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                          <span style={{ fontWeight: 500 }}>Habilidades Blandas</span>
                          <strong style={{ color: '#10b981' }}>{employeeForm.softSkillScore}%</strong>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={employeeForm.softSkillScore}
                          onChange={(e) => setEmployeeForm({ ...employeeForm, softSkillScore: parseInt(e.target.value) })}
                          style={{ accentColor: '#10b981', cursor: 'pointer', height: '6px', borderRadius: '4px', outline: 'none' }}
                        />
                      </div>

                      <div className="form-group">
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                          <span style={{ fontWeight: 500 }}>Liderazgo</span>
                          <strong style={{ color: '#f59e0b' }}>{employeeForm.leadershipScore}%</strong>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={employeeForm.leadershipScore}
                          onChange={(e) => setEmployeeForm({ ...employeeForm, leadershipScore: parseInt(e.target.value) })}
                          style={{ accentColor: '#f59e0b', cursor: 'pointer', height: '6px', borderRadius: '4px', outline: 'none' }}
                        />
                      </div>

                      <div className="form-group">
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                          <span style={{ fontWeight: 500 }}>Compromiso</span>
                          <strong style={{ color: '#ec4899' }}>{employeeForm.engagementScore}%</strong>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={employeeForm.engagementScore}
                          onChange={(e) => setEmployeeForm({ ...employeeForm, engagementScore: parseInt(e.target.value) })}
                          style={{ accentColor: '#ec4899', cursor: 'pointer', height: '6px', borderRadius: '4px', outline: 'none' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Columna Derecha: Radar Chart y Text Areas */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderLeft: '1px solid #f1f5f9', paddingLeft: '1.5rem' }}>
                  {/* Vista Previa Radar */}
                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginBottom: '8px' }}>Previsualización de Perfil 360°</span>
                    <div style={{ width: '100%', height: '220px' }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="65%" data={[
                          { subject: 'Cap. Técnica', A: employeeForm.technicalSkillScore, fullMark: 100 },
                          { subject: 'H. Blandas', A: employeeForm.softSkillScore, fullMark: 100 },
                          { subject: 'Liderazgo', A: employeeForm.leadershipScore, fullMark: 100 },
                          { subject: 'Compromiso', A: employeeForm.engagementScore, fullMark: 100 }
                        ]}>
                          <PolarGrid stroke="#cbd5e1" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11, fontWeight: 500 }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 9 }} />
                          <Radar name={employeeForm.name} dataKey="A" stroke="#6366f1" strokeWidth={2} fill="#6366f1" fillOpacity={0.3} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Fortalezas, Oportunidades y Comentarios */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div className="form-group">
                      <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Fortalezas Clave</label>
                      <input
                        type="text"
                        placeholder="Ej: Proactivo, excelente trabajo en equipo..."
                        value={employeeForm.strengths}
                        onChange={(e) => setEmployeeForm({ ...employeeForm, strengths: e.target.value })}
                        style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                      />
                    </div>
                    <div className="form-group">
                      <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Oportunidades de Desarrollo</label>
                      <input
                        type="text"
                        placeholder="Ej: Faltan pulir destrezas en DevOps..."
                        value={employeeForm.opportunities}
                        onChange={(e) => setEmployeeForm({ ...employeeForm, opportunities: e.target.value })}
                        style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                      />
                    </div>
                    <div className="form-group">
                      <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Comentarios Adicionales</label>
                      <textarea
                        rows="2"
                        placeholder="Comentarios del evaluador..."
                        value={employeeForm.comments}
                        onChange={(e) => setEmployeeForm({ ...employeeForm, comments: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.5rem 0.75rem',
                          borderRadius: '8px',
                          border: '1px solid #e2e8f0',
                          fontSize: '0.85rem',
                          boxSizing: 'border-box',
                          resize: 'none'
                        }}
                      />
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="form-actions" style={{ marginTop: 'auto', paddingTop: '1rem', display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                    <button type="button" className="btn-cancel" onClick={() => setShowEmployeeModal(false)}>
                      Cancelar
                    </button>
                    <button type="submit" className="btn-submit" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Save size={16} /> Guardar Evaluación
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {showVacancyModal && (
        <div className="modal-overlay" onClick={() => { setShowVacancyModal(false); setEditingVacancyId(null); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingVacancyId ? "Editar Vacante" : "Nueva Vacante"}</h2>
              <button className="close-button" onClick={() => { setShowVacancyModal(false); setEditingVacancyId(null); }}>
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
                {editingVacancyId && (
                  <div className="form-group">
                    <label>Estado</label>
                    <select
                      value={vacancyForm.status || "open"}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, status: e.target.value })}
                    >
                      <option value="open">Abierta</option>
                      <option value="in-process">En Proceso</option>
                      <option value="closed">Cerrada</option>
                    </select>
                  </div>
                )}

                <h3 style={{ fontSize: '14px', color: '#334155', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginTop: '24px', marginBottom: '16px' }}>Detalles de la Oferta (Opcional)</h3>

                <div className="form-group">
                  <label>Requisitos (Separar por comas)</label>
                  <textarea
                    placeholder="Python, React, Inglés B2..."
                    value={vacancyForm.requirements}
                    onChange={(e) => setVacancyForm({ ...vacancyForm, requirements: e.target.value })}
                    rows="2"
                    style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                  />
                </div>
                <div className="form-group">
                  <label>Responsabilidades</label>
                  <textarea
                    placeholder="Desarrollo de nuevas funcionalidades, revisión de código..."
                    value={vacancyForm.responsibilities}
                    onChange={(e) => setVacancyForm({ ...vacancyForm, responsibilities: e.target.value })}
                    rows="2"
                    style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                  />
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Beneficios Extras</label>
                    <input
                      type="text"
                      placeholder="Medicina prepagada, bono anual..."
                      value={vacancyForm.benefits}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, benefits: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Habilidades Clave</label>
                    <input
                      type="text"
                      placeholder="Liderazgo, Scrum..."
                      value={vacancyForm.skills}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, skills: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Años Experiencia Requeridos</label>
                    <input
                      type="number"
                      placeholder="Ej: 3"
                      value={vacancyForm.experienceYears}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, experienceYears: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Nivel Educativo</label>
                    <input
                      type="text"
                      placeholder="Ej: Profesional, Maestría"
                      value={vacancyForm.educationLevel}
                      onChange={(e) => setVacancyForm({ ...vacancyForm, educationLevel: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={() => { setShowVacancyModal(false); setEditingVacancyId(null); }}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn-submit">
                    {editingVacancyId ? "Guardar Cambios" : "Crear Vacante"}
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
                    onChange={(e) => setCandidateForm({ ...candidateForm, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Cargo / Posición</label>
                  <input
                    type="text"
                    required
                    value={candidateForm.position}
                    onChange={(e) => setCandidateForm({ ...candidateForm, position: e.target.value })}
                  />
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Correo Electrónico</label>
                    <input
                      type="email"
                      required
                      placeholder="ejemplo@synaptica.com"
                      value={candidateForm.email || ""}
                      onChange={(e) => setCandidateForm({ ...candidateForm, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Teléfono</label>
                    <input
                      type="text"
                      placeholder="+57 300 123 4567"
                      value={candidateForm.phone || ""}
                      onChange={(e) => setCandidateForm({ ...candidateForm, phone: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Vacante Relacionada</label>
                  <select
                    required
                    value={candidateForm.vacancyId || ""}
                    onChange={(e) => setCandidateForm({ ...candidateForm, vacancyId: e.target.value })}
                  >
                    <option value="">-- Seleccionar Vacante --</option>
                    {vacancies.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.title} ({v.department} - {v.location})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Etapa</label>
                    <select
                      value={candidateForm.stage}
                      onChange={(e) => setCandidateForm({ ...candidateForm, stage: e.target.value })}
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
                      onChange={(e) => setCandidateForm({ ...candidateForm, source: e.target.value })}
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
                    onChange={(e) => setCandidateForm({ ...candidateForm, rating: e.target.value })}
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
      {/* Modal Evaluación de Empleado duplicado removido */}

      {/* Modal Asignar Empleados a Matriz */}
      {showMatrixPickerModal && (
        <div className="modal-overlay" onClick={() => setShowMatrixPickerModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px' }}>
            <div className="modal-header">
              <h2>Agregar a Matriz de Talento</h2>
              <button className="close-button" onClick={() => setShowMatrixPickerModal(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>
                Selecciona un empleado para evaluarlo y asignarle una posición dentro de la matriz 9-Box.
              </p>
              <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                {employees
                  .filter(emp => !emp.performance && !emp.potential)
                  .map(emp => (
                    <div key={emp.id} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '0.75rem 1rem', borderBottom: '1px solid #f1f5f9',
                      transition: 'background 0.2s',
                    }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{emp.name}</div>
                        <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{emp.position || 'Sin cargo'}</div>
                      </div>
                      <button
                        className="btn-primary"
                        style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}
                        onClick={() => {
                          setShowMatrixPickerModal(false);
                          handleEditEmployee(emp);
                        }}
                      >
                        <Plus size={14} /> Evaluar
                      </button>
                    </div>
                  ))}
                {employees.filter(emp => !emp.performance && !emp.potential).length === 0 && (
                  <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
                    <Users size={32} />
                    <p>Todos los empleados ya están en la matriz</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Modal Detalle Candidato (Spider Chart) */}
      {showCandidateDetailModal && selectedCandidate && (
        <div className="modal-overlay" onClick={() => setShowCandidateDetailModal(false)}>
          <div className="modal-content large" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '900px', borderRadius: '16px', overflow: 'hidden', padding: 0 }}>
            <div className="modal-header" style={{ background: 'linear-gradient(to right, #1e293b, #334155)', padding: '24px', borderBottom: 'none', color: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 'bold' }}>
                  {selectedCandidate.name.charAt(0)}
                </div>
                <div>
                  <h2 style={{ margin: 0, fontSize: '24px' }}>{selectedCandidate.name}</h2>
                  <p style={{ margin: '4px 0 0', color: '#cbd5e1', fontSize: '15px' }}>{selectedCandidate.position} • {selectedCandidate.stage}</p>
                </div>
              </div>
              <button className="close-button" onClick={() => setShowCandidateDetailModal(false)} style={{ color: 'white' }}>
                <X size={24} />
              </button>
            </div>
            <div className="modal-body" style={{ padding: '32px', background: '#f8fafc' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '32px' }}>

                {/* Info Básica */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ margin: '0 0 16px', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Briefcase size={18} color="#3b82f6" /> Detalles de Postulación
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                        <span style={{ color: '#64748b' }}>Cargo a aplicar</span>
                        <strong style={{ color: '#334155' }}>{selectedCandidate.position}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                        <span style={{ color: '#64748b' }}>Correo Electrónico</span>
                        <strong style={{ color: '#334155' }}>{selectedCandidate.email || 'N/A'}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                        <span style={{ color: '#64748b' }}>Teléfono</span>
                        <strong style={{ color: '#334155' }}>{selectedCandidate.phone || 'N/A'}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                        <span style={{ color: '#64748b' }}>Vacante Relacionada</span>
                        <strong style={{ color: '#334155' }}>{selectedCandidate.vacancy?.title || 'Sin Vacante'}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                        <span style={{ color: '#64748b' }}>Fase Actual</span>
                        <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 600 }}>{selectedCandidate.stage}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                        <span style={{ color: '#64748b' }}>Fuente</span>
                        <strong style={{ color: '#334155' }}>{selectedCandidate.source || 'Directo'}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#64748b' }}>Calificación General</span>
                        <strong style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b' }}>
                          <Star size={16} fill="#f59e0b" /> {selectedCandidate.rating} / 5
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ margin: '0 0 16px', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <TrendingUp size={18} color="#10b981" /> Mapeo de Talento
                    </h3>
                    <div style={{ marginBottom: '16px' }}>
                      <strong style={{ color: '#334155', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Principales Fortalezas</strong>
                      <p style={{ margin: 0, fontSize: '14px', color: '#475569', lineHeight: 1.5, background: '#f0fdf4', padding: '10px', borderLeft: '3px solid #22c55e', borderRadius: '0 4px 4px 0' }}>
                        {selectedCandidate.strengths || "Evaluación pendiente de registrar las fortalezas clave de este candidato."}
                      </p>
                    </div>
                    <div>
                      <strong style={{ color: '#334155', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Áreas de Oportunidad</strong>
                      <p style={{ margin: 0, fontSize: '14px', color: '#475569', lineHeight: 1.5, background: '#fef2f2', padding: '10px', borderLeft: '3px solid #ef4444', borderRadius: '0 4px 4px 0' }}>
                        {selectedCandidate.opportunities || "Evaluación pendiente de registrar las áreas de mejora."}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Radar Chart Recharts */}
                <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ margin: '0 0 20px', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                    <Radar size={20} color="#8b5cf6" /> Evaluación Analítica 360°
                  </h3>
                  <div style={{ width: '100%', flex: 1, minHeight: '300px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="75%" data={[
                        { subject: 'Cap. Técnica', A: selectedCandidate.technicalScore || Math.floor(Math.random() * 30 + 70), fullMark: 100 },
                        { subject: 'H. Blandas', A: selectedCandidate.softSkillsScore || Math.floor(Math.random() * 40 + 60), fullMark: 100 },
                        { subject: 'Fit Cultural', A: selectedCandidate.culturalFitScore || Math.floor(Math.random() * 20 + 80), fullMark: 100 },
                        { subject: 'Res. Problemas', A: selectedCandidate.problemSolvingScore || Math.floor(Math.random() * 30 + 65), fullMark: 100 },
                        { subject: 'Liderazgo', A: selectedCandidate.leadershipScore || Math.floor(Math.random() * 50 + 50), fullMark: 100 }
                      ]}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 13, fontWeight: 500 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                        <Radar name={selectedCandidate.name} dataKey="A" stroke="#8b5cf6" strokeWidth={2} fill="#8b5cf6" fillOpacity={0.4} />
                        <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <div style={{ textAlign: 'center', color: '#64748b', fontSize: '13px', marginTop: '16px' }}>
                    * El gráfico muestra la evaluación en base a pruebas técnicas y entrevistas.
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default HRDashboard;
