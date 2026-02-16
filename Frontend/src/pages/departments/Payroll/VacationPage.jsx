import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { vacationAPI } from "../../../api/vacation.api";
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
  const [vacationRequests, setVacationRequests] = useState([]);
  const [vacationBalance, setVacationBalance] = useState({
    available: 0,
    used: 0,
    pending: 0,
    total: 0,
  });
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    startDate: "",
    endDate: "",
    type: "ordinarias",
    notes: "",
  });

  // Load data on mount
  useEffect(() => {
    loadVacations();
    loadBalance();
  }, []);

  const loadVacations = async () => {
    try {
      setLoading(true);
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const data = await vacationAPI.getByEmployee(user.id);
      setVacationRequests(data);
    } catch (error) {
      console.error("Error loading vacations:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadBalance = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const balance = await vacationAPI.getBalance(user.id);
      setVacationBalance(balance);
    } catch (error) {
      console.error("Error loading balance:", error);
    }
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const vacationData = {
        ...formData,
        employeeId: user.id,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
      };

      if (editingRequest) {
        await vacationAPI.update(editingRequest.id, vacationData);
        setEditingRequest(null);
      } else {
        await vacationAPI.create(vacationData);
      }
      
      setShowModal(false);
      loadVacations();
      loadBalance();
      setFormData({ startDate: "", endDate: "", type: "ordinarias", notes: "" });
    } catch (error) {
      console.error("Error saving vacation:", error);
      alert(error.message || "Error al guardar solicitud");
    }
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

  const renderSkeleton = () => (
    <div className="requests-list">
      {[1, 2, 3].map((i) => (
        <div key={i} className="request-card skeleton-card animate-pulse">
          <div className="skeleton h-24 mb-4" style={{ height: '80px', background: 'var(--bg-secondary)', borderRadius: '8px' }}></div>
          <div className="skeleton h-16" style={{ height: '40px', background: 'var(--bg-secondary)', borderRadius: '8px' }}></div>
        </div>
      ))}
    </div>
  );

  const handleApprove = async (id) => {
    try {
      await vacationAPI.approve(id);
      loadVacations();
      loadBalance();
    } catch (error) {
      console.error("Error approving vacation:", error);
      alert(error.message || "Error al aprobar solicitud");
    }
  };

  const handleReject = async (id, reason) => {
    try {
      await vacationAPI.reject(id, reason);
      loadVacations();
      loadBalance();
    } catch (error) {
      console.error("Error rejecting vacation:", error);
      alert(error.message || "Error al rechazar solicitud");
    }
  };

  return (
    <div className="vacation-page animate-fade-in">
      <header className="page-header animate-fade-in-down">
        <button className="back-button" onClick={() => navigate("/payroll")}>
          <ArrowLeft size={20} />
          <span>Volver a Nómina</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <Palmtree size={32} />
          </div>
          <div className="header-text">
            <h1>Vacaciones</h1>
            <p>Gestión de solicitudes de vacaciones</p>
          </div>
        </div>
      </header>

      {/* Balance de vacaciones */}
      <div className="vacation-balance">
        <div className="balance-card available animate-fade-in-up delay-1">
          <Calendar size={24} />
          <div className="balance-info">
            <span className="balance-value">{vacationBalance.available}</span>
            <span className="balance-label">Días Disponibles</span>
          </div>
        </div>
        <div className="balance-card used animate-fade-in-up delay-2">
          <CheckCircle size={24} />
          <div className="balance-info">
            <span className="balance-value">{vacationBalance.used}</span>
            <span className="balance-label">Días Usados</span>
          </div>
        </div>
        <div className="balance-card pending animate-fade-in-up delay-3">
          <Clock size={24} />
          <div className="balance-info">
            <span className="balance-value">{vacationBalance.pending}</span>
            <span className="balance-label">Días Pendientes</span>
          </div>
        </div>
        <div className="balance-card total animate-fade-in-up delay-4">
          <Palmtree size={24} />
          <div className="balance-info">
            <span className="balance-value">{vacationBalance.total}</span>
            <span className="balance-label">Total Anual</span>
          </div>
        </div>
      </div>

      {/* Tabs y acciones */}
      <div className="content-header animate-fade-in-up delay-2">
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
          <button className="btn-primary" onClick={handleNewRequest}>
            <Plus size={18} />
            Nueva Solicitud
          </button>
        </div>
      </div>

      {loading ? (
        renderSkeleton()
      ) : (
        <>
          {activeTab === "calendar" && (
            <div className="calendar-view animate-fade-in">
              <div className="calendar-header">
                <h3>Calendario de Vacaciones</h3>
                <p>Vista general de las vacaciones programadas</p>
              </div>
              <div className="calendar-timeline">
                {vacationRequests
                  .filter((r) => r.status === "approved" || r.status === "pending")
                  .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
                  .map((request, index) => (
                    <div
                      key={request.id}
                      className={`calendar-item ${request.status} animate-fade-in-up`}
                      style={{ animationDelay: `${index * 0.05}s` }}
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
                          {request.employee?.fullName || "Empleado"}
                        </span>
                        <span className="calendar-days">{request.days} días</span>
                        {getStatusBadge(request.status)}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {activeTab === "approve" && (
            <div className="requests-list">
              {vacationRequests.filter((r) => r.status === "pending").length ===
              0 ? (
                <div className="empty-state animate-scale-in">
                  <CheckCircle size={48} />
                  <h3>No hay solicitudes pendientes</h3>
                  <p>Todas las solicitudes han sido procesadas</p>
                </div>
              ) : (
                vacationRequests
                  .filter((r) => r.status === "pending")
                  .map((request, index) => (
                    <div 
                      key={request.id} 
                      className="request-card animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="request-header">
                        <div className="employee-info">
                          <h3 className="employee-name">{request.employee?.fullName || "Empleado"}</h3>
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
                          <button className="btn-success" onClick={() => handleApprove(request.id)}>
                            Aprobar
                          </button>
                          <button className="btn-danger-outline" onClick={() => handleReject(request.id, "Rechazado por el administrador")}>
                            Rechazar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
              )}
            </div>
          )}

          {activeTab === "requests" && (
            <div className="requests-list">
              {filteredRequests.length === 0 ? (
                <div className="empty-state animate-scale-in">
                  <Palmtree size={48} />
                  <h3>No hay solicitudes</h3>
                  <p>Crea tu primera solicitud de vacaciones</p>
                </div>
              ) : (
                filteredRequests.map((request, index) => (
                  <div 
                    key={request.id} 
                    className="request-card animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="request-header">
                      <div className="employee-info">
                        <h3 className="employee-name">{request.employee?.fullName || "Mi Solicitud"}</h3>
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
                      {request.status === "pending" && (
                        <div className="request-actions">
                          <button className="btn-edit" onClick={() => handleEdit(request)}>
                            <Edit3 size={14} />
                            <span>Editar</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}

      {/* Modal de nueva solicitud */}
      {showModal && (
        <div className="modal-overlay animate-fade-in" onClick={() => setShowModal(false)}>
          <div className="modal-content animate-modal-in" onClick={(e) => e.stopPropagation()}>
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
