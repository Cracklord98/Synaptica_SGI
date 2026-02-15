import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PaidLeavePage.scss";
import {
  Calendar,
  ArrowLeft,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  FileText,
} from "lucide-react";

const PaidLeavePage = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [requests, setRequests] = useState([
    {
      id: 1,
      employee: "Pedro Ramírez",
      type: "Calamidad doméstica",
      startDate: "2026-01-18",
      endDate: "2026-01-20",
      days: 3,
      status: "approved",
      reason: "Emergencia familiar",
    },
    {
      id: 2,
      employee: "Laura Gómez",
      type: "Cita médica",
      startDate: "2026-01-22",
      endDate: "2026-01-22",
      days: 1,
      status: "pending",
      reason: "Cita médica especialista",
    },
    {
      id: 3,
      employee: "Diego Herrera",
      type: "Diligencia personal",
      startDate: "2026-01-25",
      endDate: "2026-01-25",
      days: 1,
      status: "pending",
      reason: "Trámite en notaría",
    },
  ]);

  const [formData, setFormData] = useState({
    type: "Cita médica",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const stats = {
    pending: requests.filter((r) => r.status === "pending").length,
    approved: requests.filter((r) => r.status === "approved").length,
    thisMonth: requests.length,
    avgDays: 2,
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { class: "pending", text: "Pendiente", icon: AlertCircle },
      approved: { class: "approved", text: "Aprobado", icon: CheckCircle },
    };
    const badge = badges[status] || badges.pending;
    const Icon = badge.icon;
    return (
      <span className={`status-badge ${badge.class}`}>
        <Icon size={14} />
        {badge.text}
      </span>
    );
  };

  const filteredRequests = requests.filter((r) => {
    if (activeTab === "pending") return r.status === "pending";
    if (activeTab === "approved") return r.status === "approved";
    return true;
  });

  return (
    <div className="paid-leave-page">
      <header className="page-header">
        <button className="back-button" onClick={() => navigate("/payroll")}>
          <ArrowLeft size={20} />
          <span>Volver a Nómina</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <Calendar size={28} />
          </div>
          <div className="header-text">
            <h1>Permisos Remunerados</h1>
            <p>Solicitud y aprobación de permisos con goce de sueldo</p>
          </div>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <AlertCircle size={24} className="stat-icon warning" />
          <div className="stat-info">
            <span className="stat-value">{stats.pending}</span>
            <span className="stat-label">Pendientes</span>
          </div>
        </div>
        <div className="stat-card">
          <CheckCircle size={24} className="stat-icon success" />
          <div className="stat-info">
            <span className="stat-value">{stats.approved}</span>
            <span className="stat-label">Aprobados</span>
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
            <span className="stat-label">Promedio</span>
          </div>
        </div>
      </div>

      <div className="content-header">
        <div className="tabs">
          <button
            className={`tab ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            Todos
          </button>
          <button
            className={`tab ${activeTab === "pending" ? "active" : ""}`}
            onClick={() => setActiveTab("pending")}
          >
            Pendientes
          </button>
          <button
            className={`tab ${activeTab === "approved" ? "active" : ""}`}
            onClick={() => setActiveTab("approved")}
          >
            Aprobados
          </button>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          Solicitar Permiso
        </button>
      </div>

      <div className="requests-list">
        {filteredRequests.length === 0 ? (
          <div className="empty-state">
            <Calendar size={48} />
            <h3>No hay permisos</h3>
            <p>No se encontraron permisos con los filtros seleccionados</p>
          </div>
        ) : (
          filteredRequests.map((req) => (
            <div key={req.id} className="request-card">
              <div className="request-header">
                <div className="employee-info">
                  <span className="employee-name">{req.employee}</span>
                  <span className="request-type">{req.type}</span>
                </div>
                {getStatusBadge(req.status)}
              </div>
              <div className="request-body">
                <div className="info-item">
                  <Calendar size={16} />
                  <span>
                    {new Date(req.startDate).toLocaleDateString("es-CO")}
                    {req.startDate !== req.endDate &&
                      ` - ${new Date(req.endDate).toLocaleDateString("es-CO")}`}
                  </span>
                </div>
                <div className="info-item">
                  <Clock size={16} />
                  <span>
                    {req.days} día{req.days > 1 ? "s" : ""}
                  </span>
                </div>
                <div className="info-item">
                  <FileText size={16} />
                  <span>{req.reason}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Solicitar Permiso Remunerado</h2>
              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const startD = new Date(formData.startDate);
                const endD = new Date(formData.endDate);
                const diffTime = Math.abs(endD - startD);
                const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
                const newRequest = {
                  id: requests.length + 1,
                  employee: "Usuario Actual",
                  type: formData.type,
                  startDate: formData.startDate,
                  endDate: formData.endDate,
                  days,
                  status: "pending",
                  reason: formData.reason,
                };
                setRequests([newRequest, ...requests]);
                setShowModal(false);
                setFormData({
                  type: "Cita médica",
                  startDate: "",
                  endDate: "",
                  reason: "",
                });
              }}
            >
              <div className="form-group">
                <label>Tipo de Permiso</label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                >
                  <option value="Cita médica">Cita médica</option>
                  <option value="Calamidad doméstica">
                    Calamidad doméstica
                  </option>
                  <option value="Diligencia personal">
                    Diligencia personal
                  </option>
                  <option value="Licencia de luto">Licencia de luto</option>
                  <option value="Licencia de maternidad/paternidad">
                    Licencia de maternidad/paternidad
                  </option>
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Fecha de Inicio</label>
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
                  <label>Fecha de Fin</label>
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
                <label>Motivo</label>
                <textarea
                  value={formData.reason}
                  onChange={(e) =>
                    setFormData({ ...formData, reason: e.target.value })
                  }
                  placeholder="Describe el motivo del permiso..."
                  rows={3}
                  required
                />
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
                  Enviar Solicitud
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaidLeavePage;
