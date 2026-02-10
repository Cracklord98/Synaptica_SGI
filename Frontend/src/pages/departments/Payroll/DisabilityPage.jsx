import { useState } from "react";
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
import "./DisabilityPage.scss";

const DisabilityPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("active");
  const [showModal, setShowModal] = useState(false);
  const [disabilities] = useState([
    {
      id: 1,
      employee: "Juan Pérez",
      type: "Enfermedad General",
      startDate: "2026-01-10",
      endDate: "2026-01-20",
      days: 10,
      status: "active",
      eps: "Sura",
      diagnosis: "Fractura de tobillo",
      certificate: true,
    },
    {
      id: 2,
      employee: "María García",
      type: "Accidente Laboral",
      startDate: "2026-01-05",
      endDate: "2026-01-15",
      days: 10,
      status: "completed",
      arl: "Positiva",
      diagnosis: "Lesión en espalda",
      certificate: true,
    },
    {
      id: 3,
      employee: "Carlos López",
      type: "Licencia de Maternidad",
      startDate: "2025-12-01",
      endDate: "2026-04-28",
      days: 148,
      status: "active",
      eps: "Nueva EPS",
      diagnosis: "Licencia de maternidad",
      certificate: true,
    },
  ]);

  const [formData, setFormData] = useState({
    type: "enfermedad-general",
    startDate: "",
    endDate: "",
    diagnosis: "",
    entity: "",
    certificate: null,
  });

  const stats = {
    active: disabilities.filter((d) => d.status === "active").length,
    thisMonth: 8,
    avgDays: 12,
    pendingCertificates: 2,
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: { class: "active", text: "Activa", icon: AlertCircle },
      completed: { class: "completed", text: "Finalizada", icon: CheckCircle },
      pending: { class: "pending", text: "Pendiente", icon: Clock },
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Lógica para guardar
    setShowModal(false);
  };

  const filteredDisabilities = disabilities.filter((d) => {
    if (activeTab === "active") return d.status === "active";
    if (activeTab === "completed") return d.status === "completed";
    return true;
  });

  return (
    <div className="disability-page">
      <header className="page-header">
        <button className="back-button" onClick={() => navigate("/payroll")}>
          <ArrowLeft size={20} />
          <span>Volver a Nómina</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <Heart size={28} />
          </div>
          <div className="header-text">
            <h1>Incapacidades</h1>
            <p>Registro y seguimiento de incapacidades médicas</p>
          </div>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <AlertCircle size={24} className="stat-icon active" />
          <div className="stat-info">
            <span className="stat-value">{stats.active}</span>
            <span className="stat-label">Incapacidades Activas</span>
          </div>
        </div>
        <div className="stat-card">
          <Calendar size={24} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-value">{stats.thisMonth}</span>
            <span className="stat-label">Este Mes</span>
          </div>
        </div>
        <div className="stat-card">
          <Clock size={24} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-value">{stats.avgDays} días</span>
            <span className="stat-label">Promedio Duración</span>
          </div>
        </div>
        <div className="stat-card">
          <FileText size={24} className="stat-icon warning" />
          <div className="stat-info">
            <span className="stat-value">{stats.pendingCertificates}</span>
            <span className="stat-label">Certificados Pendientes</span>
          </div>
        </div>
      </div>

      {/* Tabs y acciones */}
      <div className="content-header">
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
          <Plus size={18} />
          Registrar Incapacidad
        </button>
      </div>

      {/* Lista de incapacidades */}
      <div className="disabilities-list">
        {filteredDisabilities.length === 0 ? (
          <div className="empty-state">
            <Heart size={48} />
            <h3>No hay incapacidades</h3>
            <p>
              No se encontraron incapacidades{" "}
              {activeTab === "active"
                ? "activas"
                : activeTab === "completed"
                  ? "finalizadas"
                  : ""}{" "}
              registradas.
            </p>
          </div>
        ) : (
          filteredDisabilities.map((disability) => (
            <div key={disability.id} className="disability-card">
              <div className="card-header">
                <div className="employee-info">
                  <h3>{disability.employee}</h3>
                  <span className="disability-type">{disability.type}</span>
                </div>
                {getStatusBadge(disability.status)}
              </div>
              <div className="card-body">
                <div className="info-grid">
                  <div className="info-item">
                    <Calendar size={16} />
                    <div className="info-content">
                      <span className="info-label">Período</span>
                      <span className="info-value">
                        {new Date(disability.startDate).toLocaleDateString(
                          "es-CO",
                        )}{" "}
                        -{" "}
                        {new Date(disability.endDate).toLocaleDateString(
                          "es-CO",
                        )}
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
                      <span className="info-value">
                        {disability.eps || disability.arl}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card-footer">
                {disability.certificate ? (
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

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Registrar Incapacidad</h2>
              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Tipo de Incapacidad</label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                >
                  <option value="enfermedad-general">Enfermedad General</option>
                  <option value="accidente-laboral">Accidente Laboral</option>
                  <option value="maternidad">Licencia de Maternidad</option>
                  <option value="paternidad">Licencia de Paternidad</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Fecha Inicio</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) =>
                      setFormData({ ...formData, startDate: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Fecha Fin</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) =>
                      setFormData({ ...formData, endDate: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Diagnóstico</label>
                <textarea
                  value={formData.diagnosis}
                  onChange={(e) =>
                    setFormData({ ...formData, diagnosis: e.target.value })
                  }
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
                  onChange={(e) =>
                    setFormData({ ...formData, entity: e.target.value })
                  }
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
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowModal(false)}
                >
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
