import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  Calendar,
  Clock,
  FileText,
  ArrowLeft,
  Plus,
  AlertCircle,
  CheckCircle,
  Upload,
} from "lucide-react";
import { disabilityAPI } from "../../../api/disability.api";
import "./DisabilityPage.scss";

const DisabilityPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("active");
  const [showModal, setShowModal] = useState(false);
  const [disabilities, setDisabilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    active: 0,
    thisMonth: 0,
    avgDays: 0,
    pendingCertificates: 0,
  });

  const [formData, setFormData] = useState({
    employeeId: null,
    type: "EnfermedadGeneral",
    startDate: "",
    endDate: "",
    diagnosis: "",
    entity: "",
    status: "Active",
  });

  // Load disabilities and stats
  useEffect(() => {
    loadDisabilities();
    loadStats();
  }, []);

  const loadDisabilities = async () => {
    try {
      setLoading(true);
      const data = await disabilityAPI.getAll();
      setDisabilities(data);
    } catch (error) {
      console.error("Error loading disabilities:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const statsData = await disabilityAPI.getStats();
      setStats(statsData);
    } catch (error) {
      console.error("Error loading stats:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const employeeId = user.id;

      const disabilityData = {
        ...formData,
        employeeId,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
      };

      await disabilityAPI.create(disabilityData);
      setShowModal(false);
      loadDisabilities();
      loadStats();
      setFormData({
        employeeId: null,
        type: "EnfermedadGeneral",
        startDate: "",
        endDate: "",
        diagnosis: "",
        entity: "",
        status: "Active",
      });
    } catch (error) {
      console.error("Error creating disability:", error);
      alert(error.message || "Error al crear incapacidad");
    }
  };

  const filteredDisabilities = disabilities.filter((d) => {
    if (activeTab === "active") return d.status?.toLowerCase() === "active";
    if (activeTab === "completed") return d.status?.toLowerCase() === "completed";
    return true;
  });

  const renderSkeleton = () => (
    <div className="disabilities-list">
      {[1, 2, 3].map((i) => (
        <div key={i} className="disability-card skeleton-card animate-pulse">
          <div className="skeleton h-24 mb-4" style={{ height: '100px', background: 'var(--bg-secondary)', borderRadius: '8px' }}></div>
          <div className="skeleton h-16" style={{ height: '60px', background: 'var(--bg-secondary)', borderRadius: '8px' }}></div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="disability-page animate-fade-in">
      <div className="page-header animate-fade-in-down">
        <button className="back-button" onClick={() => navigate("/payroll")}>
          <ArrowLeft size={20} />
          <span>Volver a Nómina</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <Heart size={32} />
          </div>
          <div className="header-text">
            <h1>Incapacidades Médicas</h1>
            <p>Gestión y seguimiento de ausencias por salud</p>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card animate-fade-in-up delay-1">
          <div className="stat-icon active">
            <Heart size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.active}</span>
            <span className="stat-label">Incapacidades Activas</span>
          </div>
        </div>
        <div className="stat-card animate-fade-in-up delay-2">
          <div className="stat-icon">
            <Calendar size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.thisMonth}</span>
            <span className="stat-label">Este Mes</span>
          </div>
        </div>
        <div className="stat-card animate-fade-in-up delay-3">
          <div className="stat-icon warning">
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.avgDays}</span>
            <span className="stat-label">Promedio de Días</span>
          </div>
        </div>
        <div className="stat-card animate-fade-in-up delay-4">
          <div className="stat-icon">
            <FileText size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats.pendingCertificates}</span>
            <span className="stat-label">Certificados Pendientes</span>
          </div>
        </div>
      </div>

      <div className="content-header animate-fade-in-up delay-2">
        <div className="tabs">
          <button
            className={`tab ${activeTab === "active" ? "active" : ""}`}
            onClick={() => setActiveTab("active")}
          >
            Activas
          </button>
          <button
            className={`tab ${activeTab === "completed" ? "active" : ""}`}
            onClick={() => setActiveTab("completed")}
          >
            Finalizadas
          </button>
          <button
            className={`tab ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            Todas
          </button>
        </div>

        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={20} />
          <span>Registrar Incapacidad</span>
        </button>
      </div>

      {loading ? (
        renderSkeleton()
      ) : (
        <div className="disabilities-list">
          {filteredDisabilities.length === 0 ? (
            <div className="empty-state animate-scale-in">
              <AlertCircle size={48} />
              <h3>No se encontraron registros</h3>
              <p>No hay incapacidades que coincidan con el filtro seleccionado.</p>
            </div>
          ) : (
            filteredDisabilities.map((disability, index) => (
              <div 
                key={disability.id} 
                className="disability-card animate-fade-in-up"
                style={{ animationDelay: `${(index + 3) * 0.1}s` }}
              >
                <div className="card-header">
                  <div className="employee-info">
                    <h3>{disability.employee?.fullName || "Empleado"}</h3>
                    <span className="disability-type">{disability.type}</span>
                  </div>
                  <div className={`status-badge ${disability.status?.toLowerCase()} ${(disability.status?.toLowerCase() === 'active') ? 'animate-pulse-glow' : ''}`}>
                    {disability.status?.toLowerCase() === "active" ? (
                      <Clock size={14} />
                    ) : (
                      <CheckCircle size={14} />
                    )}
                    {disability.status?.toLowerCase() === "active" ? "En curso" : "Finalizada"}
                  </div>
                </div>
                <div className="card-body">
                  <div className="info-grid">
                    <div className="info-item">
                      <Calendar size={16} />
                      <div className="info-content">
                        <span className="info-label">Período</span>
                        <span className="info-value">
                          {new Date(disability.startDate).toLocaleDateString("es-CO")} - {new Date(disability.endDate).toLocaleDateString("es-CO")}
                        </span>
                      </div>
                    </div>
                    <div className="info-item">
                      <Clock size={16} />
                      <div className="info-content">
                        <span className="info-label">Duración</span>
                        <span className="info-value">{disability.days} días</span>
                      </div>
                    </div>
                    <div className="info-item">
                      <Heart size={16} />
                      <div className="info-content">
                        <span className="info-label">Diagnóstico</span>
                        <span className="info-value">{disability.diagnosis}</span>
                      </div>
                    </div>
                    <div className="info-item">
                      <FileText size={16} />
                      <div className="info-content">
                        <span className="info-label">Entidad</span>
                        <span className="info-value">{disability.entity || "N/A"}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-footer">
                  {disability.certificatePath ? (
                    <span className="certificate-badge success">
                      <CheckCircle size={14} />
                      Certificado cargado
                    </span>
                  ) : (
                    <span className="certificate-badge pending">
                      <AlertCircle size={14} />
                      Certificado pendiente
                    </span>
                  )}
                  <div className="card-actions">
                    <button className="btn-outline btn-sm">Ver Detalle</button>
                    <button className="btn-outline btn-sm">Descargar</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay animate-fade-in" onClick={() => setShowModal(false)}>
          <div className="modal-content animate-modal-in" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Registrar Incapacidad</h2>
              <button className="close-button" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Tipo de Incapacidad</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="EnfermedadGeneral">Enfermedad General</option>
                  <option value="AccidenteLaboral">Accidente Laboral</option>
                  <option value="Maternidad">Licencia de Maternidad</option>
                  <option value="Paternidad">Licencia de Paternidad</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Fecha Inicio</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Fecha Fin</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Diagnóstico</label>
                <textarea
                  value={formData.diagnosis}
                  onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  placeholder="Descripción del diagnóstico médico..."
                  rows={3}
                  required
                />
              </div>

              <div className="form-group">
                <label>Entidad (EPS/ARL)</label>
                <input
                  type="text"
                  value={formData.entity}
                  onChange={(e) => setFormData({ ...formData, entity: e.target.value })}
                  placeholder="Nombre de la EPS o ARL"
                  required
                />
              </div>

              <div className="form-group">
                <label>Certificado Médico</label>
                <div className="file-upload">
                  <Upload size={24} />
                  <span>Arrastra o haz clic para subir el certificado</span>
                  <input type="file" accept=".pdf,.jpg,.png" />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Registrar Incapacidad
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisabilityPage;
