import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./VacationPage.scss";
import {
  Palmtree,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowLeft,
  Plus,
  Search,
} from "lucide-react";

const VacationPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("requests");
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // Datos de ejemplo
  const [vacationRequests, setVacationRequests] = useState([
    {
      id: 1,
      employee: "Juan Pérez",
      startDate: "2026-02-01",
      endDate: "2026-02-15",
      days: 15,
      status: "pending",
      type: "ordinarias",
      createdAt: "2026-01-15",
    },
    {
      id: 2,
      employee: "María García",
      startDate: "2026-01-20",
      endDate: "2026-01-25",
      days: 5,
      status: "approved",
      type: "ordinarias",
      createdAt: "2026-01-10",
    },
    {
      id: 3,
      employee: "Carlos López",
      startDate: "2026-03-01",
      endDate: "2026-03-10",
      days: 10,
      status: "rejected",
      type: "anticipadas",
      createdAt: "2026-01-12",
    },
  ]);

  const [formData, setFormData] = useState({
    startDate: "",
    endDate: "",
    type: "ordinarias",
    notes: "",
  });

  const vacationBalance = {
    available: 15,
    used: 10,
    pending: 5,
    total: 30,
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { icon: AlertCircle, class: "pending", text: "Pendiente" },
      approved: { icon: CheckCircle, class: "approved", text: "Aprobada" },
      rejected: { icon: XCircle, class: "rejected", text: "Rechazada" },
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
    const newRequest = {
      id: vacationRequests.length + 1,
      employee: "Usuario Actual",
      ...formData,
      days: calculateDays(formData.startDate, formData.endDate),
      status: "pending",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setVacationRequests([newRequest, ...vacationRequests]);
    setShowModal(false);
    setFormData({ startDate: "", endDate: "", type: "ordinarias", notes: "" });
  };

  const calculateDays = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const filteredRequests = vacationRequests.filter((req) => {
    const matchesSearch = req.employee
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || req.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="vacation-page">
      <header className="page-header">
        <button className="back-button" onClick={() => navigate("/payroll")}>
          <ArrowLeft size={20} />
          <span>Volver a Nómina</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <Palmtree size={28} />
          </div>
          <div className="header-text">
            <h1>Vacaciones</h1>
            <p>Gestión de solicitudes de vacaciones</p>
          </div>
        </div>
      </header>

      {/* Balance de vacaciones */}
      <div className="vacation-balance">
        <div className="balance-card available">
          <Calendar size={24} />
          <div className="balance-info">
            <span className="balance-value">{vacationBalance.available}</span>
            <span className="balance-label">Días Disponibles</span>
          </div>
        </div>
        <div className="balance-card used">
          <CheckCircle size={24} />
          <div className="balance-info">
            <span className="balance-value">{vacationBalance.used}</span>
            <span className="balance-label">Días Usados</span>
          </div>
        </div>
        <div className="balance-card pending">
          <Clock size={24} />
          <div className="balance-info">
            <span className="balance-value">{vacationBalance.pending}</span>
            <span className="balance-label">Días Pendientes</span>
          </div>
        </div>
        <div className="balance-card total">
          <Palmtree size={24} />
          <div className="balance-info">
            <span className="balance-value">{vacationBalance.total}</span>
            <span className="balance-label">Total Anual</span>
          </div>
        </div>
      </div>

      {/* Tabs y acciones */}
      <div className="content-header">
        <div className="tabs">
          <button
            className={`tab ${activeTab === "requests" ? "active" : ""}`}
            onClick={() => setActiveTab("requests")}
          >
            Mis Solicitudes
          </button>
          <button
            className={`tab ${activeTab === "calendar" ? "active" : ""}`}
            onClick={() => setActiveTab("calendar")}
          >
            Calendario
          </button>
        </div>
        <div className="actions">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="filter-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Todos los estados</option>
            <option value="pending">Pendientes</option>
            <option value="approved">Aprobadas</option>
            <option value="rejected">Rechazadas</option>
          </select>
          <button className="btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={18} />
            Nueva Solicitud
          </button>
        </div>
      </div>

      {/* Lista de solicitudes */}
      <div className="requests-list">
        {filteredRequests.length === 0 ? (
          <div className="empty-state">
            <Palmtree size={48} />
            <h3>No hay solicitudes</h3>
            <p>Crea tu primera solicitud de vacaciones</p>
          </div>
        ) : (
          filteredRequests.map((request) => (
            <div key={request.id} className="request-card">
              <div className="request-header">
                <div className="employee-info">
                  <span className="employee-name">{request.employee}</span>
                  <span className="request-type">{request.type}</span>
                </div>
                {getStatusBadge(request.status)}
              </div>
              <div className="request-body">
                <div className="date-range">
                  <Calendar size={16} />
                  <span>
                    {new Date(request.startDate).toLocaleDateString("es-CO")} -{" "}
                    {new Date(request.endDate).toLocaleDateString("es-CO")}
                  </span>
                </div>
                <div className="days-count">
                  <Clock size={16} />
                  <span>{request.days} días</span>
                </div>
              </div>
              <div className="request-footer">
                <span className="created-date">
                  Solicitado el{" "}
                  {new Date(request.createdAt).toLocaleDateString("es-CO")}
                </span>
                {request.status === "pending" && (
                  <div className="request-actions">
                    <button className="btn-outline btn-sm">Editar</button>
                    <button className="btn-danger btn-sm">Cancelar</button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal de nueva solicitud */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Nueva Solicitud de Vacaciones</h2>
              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Tipo de Vacaciones</label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                >
                  <option value="ordinarias">Ordinarias</option>
                  <option value="anticipadas">Anticipadas</option>
                  <option value="colectivas">Colectivas</option>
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
              {formData.startDate && formData.endDate && (
                <div className="days-preview">
                  <Clock size={16} />
                  <span>
                    {calculateDays(formData.startDate, formData.endDate)} días
                    solicitados
                  </span>
                </div>
              )}
              <div className="form-group">
                <label>Notas (opcional)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  placeholder="Agrega notas o comentarios..."
                  rows={3}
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

export default VacationPage;
