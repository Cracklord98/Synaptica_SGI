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
  Edit3,
} from "lucide-react";

const VacationPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("requests");
  const [showModal, setShowModal] = useState(false);
  const [editingRequest, setEditingRequest] = useState(null);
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
    if (editingRequest) {
      // Update existing request
      setVacationRequests(
        vacationRequests.map((req) =>
          req.id === editingRequest.id
            ? {
                ...req,
                ...formData,
                days: calculateDays(formData.startDate, formData.endDate),
              }
            : req,
        ),
      );
      setEditingRequest(null);
    } else {
      // Create new request
      const newRequest = {
        id: vacationRequests.length + 1,
        employee: "Usuario Actual",
        ...formData,
        days: calculateDays(formData.startDate, formData.endDate),
        status: "pending",
        createdAt: new Date().toISOString().split("T")[0],
      };
      setVacationRequests([newRequest, ...vacationRequests]);
    }
    setShowModal(false);
    setFormData({ startDate: "", endDate: "", type: "ordinarias", notes: "" });
  };

  const handleEdit = (request) => {
    setEditingRequest(request);
    setFormData({
      startDate: request.startDate,
      endDate: request.endDate,
      type: request.type,
      notes: request.notes || "",
    });
    setShowModal(true);
  };

  const handleNewRequest = () => {
    setEditingRequest(null);
    setFormData({ startDate: "", endDate: "", type: "ordinarias", notes: "" });
    setShowModal(true);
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
          <button
            className={`tab ${activeTab === "approve" ? "active" : ""}`}
            onClick={() => setActiveTab("approve")}
          >
            Solicitudes para Aprobar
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
          <button className="btn-primary" onClick={handleNewRequest}>
            <Plus size={18} />
            Nueva Solicitud
          </button>
        </div>
      </div>

      {/* Calendar Tab */}
      {activeTab === "calendar" && (
        <div className="calendar-view">
          <div className="calendar-header">
            <h3>Calendario de Vacaciones</h3>
            <p>Vista general de las vacaciones programadas</p>
          </div>
          <div className="calendar-timeline">
            {vacationRequests
              .filter((r) => r.status === "approved" || r.status === "pending")
              .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
              .map((request) => (
                <div
                  key={request.id}
                  className={`calendar-item ${request.status}`}
                >
                  <div className="calendar-item-date">
                    <Calendar size={16} />
                    <span>
                      {new Date(request.startDate).toLocaleDateString("es-CO", {
                        day: "2-digit",
                        month: "short",
                      })}{" "}
                      -{" "}
                      {new Date(request.endDate).toLocaleDateString("es-CO", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="calendar-item-info">
                    <span className="calendar-employee">
                      {request.employee}
                    </span>
                    <span className="calendar-days">{request.days} días</span>
                    {getStatusBadge(request.status)}
                  </div>
                </div>
              ))}
            {vacationRequests.filter(
              (r) => r.status === "approved" || r.status === "pending",
            ).length === 0 && (
              <div className="empty-state">
                <Calendar size={48} />
                <h3>Sin vacaciones programadas</h3>
                <p>No hay vacaciones aprobadas o pendientes</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Approve Tab */}
      {activeTab === "approve" && (
        <div className="requests-list">
          {vacationRequests.filter((r) => r.status === "pending").length ===
          0 ? (
            <div className="empty-state">
              <CheckCircle size={48} />
              <h3>No hay solicitudes pendientes</h3>
              <p>Todas las solicitudes han sido procesadas</p>
            </div>
          ) : (
            vacationRequests
              .filter((r) => r.status === "pending")
              .map((request) => (
                <div key={request.id} className="request-card">
                  <div className="request-header">
                    <div className="employee-info">
                      <h3 className="employee-name">{request.employee}</h3>
                      <span className="request-type-badge">{request.type}</span>
                    </div>
                    {getStatusBadge(request.status)}
                  </div>
                  
                  <div className="request-content">
                    <div className="info-grid">
                      <div className="info-item">
                        <div className="info-label">Periodo</div>
                        <div className="info-value">
                          <Calendar size={14} />
                          <span>
                            {new Date(request.startDate).toLocaleDateString("es-CO")} -{" "}
                            {new Date(request.endDate).toLocaleDateString("es-CO")}
                          </span>
                        </div>
                      </div>
                      <div className="info-item">
                        <div className="info-label">Duración</div>
                        <div className="info-value highlight">
                          <Clock size={14} />
                          <span>{request.days} días hábiles</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="request-footer">
                    <div className="request-meta">
                      <span className="created-date">
                        Solicitado el {new Date(request.createdAt).toLocaleDateString("es-CO")}
                      </span>
                    </div>
                    <div className="request-actions">
                      <button
                        className="btn-success"
                        onClick={() => {
                          setVacationRequests(
                            vacationRequests.map((r) =>
                              r.id === request.id
                                ? { ...r, status: "approved" }
                                : r,
                            ),
                          );
                        }}
                      >
                        Aprobar
                      </button>
                      <button
                        className="btn-danger-outline"
                        onClick={() => {
                          setVacationRequests(
                            vacationRequests.map((r) =>
                              r.id === request.id
                                ? { ...r, status: "rejected" }
                                : r,
                            ),
                          );
                        }}
                      >
                        Rechazar
                      </button>
                    </div>
                  </div>
                </div>
              ))
          )}
        </div>
      )}

      {/* Lista de solicitudes */}
      {activeTab === "requests" && (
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
                    <h3 className="employee-name">{request.employee}</h3>
                    <span className="request-type-badge">{request.type}</span>
                  </div>
                  {getStatusBadge(request.status)}
                </div>
                
                <div className="request-content">
                  <div className="info-grid">
                    <div className="info-item">
                      <div className="info-label">Periodo</div>
                      <div className="info-value">
                        <Calendar size={14} />
                        <span>
                          {new Date(request.startDate).toLocaleDateString("es-CO")} -{" "}
                          {new Date(request.endDate).toLocaleDateString("es-CO")}
                        </span>
                      </div>
                    </div>
                    <div className="info-item">
                      <div className="info-label">Duración</div>
                      <div className="info-value highlight">
                        <Clock size={14} />
                        <span>{request.days} días hábiles</span>
                      </div>
                    </div>
                  </div>
                  
                  {request.notes && (
                    <div className="request-notes">
                      <strong>Nota:</strong> {request.notes}
                    </div>
                  )}
                </div>

                <div className="request-footer">
                  <div className="request-meta">
                    <span className="created-date">
                      Solicitado el {new Date(request.createdAt).toLocaleDateString("es-CO")}
                    </span>
                  </div>
                  {request.status === "pending" && (
                    <div className="request-actions">
                      <button
                        className="btn-edit"
                        onClick={() => handleEdit(request)}
                        title="Editar solicitud"
                      >
                        <Edit3 size={14} />
                        <span>Editar</span>
                      </button>
                      <button
                        className="btn-cancel"
                        onClick={() => {
                          if(confirm("¿Estás seguro de que deseas cancelar esta solicitud?")) {
                            setVacationRequests(
                              vacationRequests.filter((r) => r.id !== request.id),
                            );
                          }
                        }}
                        title="Cancelar solicitud"
                      >
                        <span>Cancelar</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modal de nueva solicitud */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {editingRequest
                  ? "Editar Solicitud de Vacaciones"
                  : "Nueva Solicitud de Vacaciones"}
              </h2>
              <button
                className="close-button"
                onClick={() => {
                  setShowModal(false);
                  setEditingRequest(null);
                }}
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
