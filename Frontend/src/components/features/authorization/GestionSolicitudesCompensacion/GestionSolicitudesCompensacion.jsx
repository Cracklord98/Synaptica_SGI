import { useEffect, useState } from "react";
import { useAuth } from "../../../../hooks/useAuth";
import { API_CONFIG } from "../../../../environments/api.config";
import { getAuthHeaders } from "../../../../environments/api.config";
import dayjs from "dayjs";
import { CheckCircle, XCircle, Clock, Trash2, Eye } from "lucide-react";
import "./GestionSolicitudesCompensacion.scss";

export default function GestionSolicitudesCompensacion() {
  const { userRole } = useAuth();
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const fetchSolicitudes = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}/api/compensation-requests`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Error al cargar solicitudes");
      }

      const data = await response.json();
      const solicitudesArray = Array.isArray(data) ? data : [];
      setSolicitudes(solicitudesArray);
    } catch (err) {
      console.error("Error al cargar solicitudes:", err);
      setError("Error al cargar las solicitudes. Por favor, intente nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSolicitudes();
  }, []);

  const handleDecision = async (id, status) => {
    setError("");
    setSuccess("");
    
    let justification = "";
    if (status === "Rejected") {
      justification = prompt("Motivo de rechazo:");
      if (justification === null) return;
    }

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}/api/compensation-requests/${id}/status`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          status,
          justification,
        }),
      });

      if (!response.ok) {
        throw new Error("Error al actualizar solicitud");
      }

      setSuccess(
        `Solicitud ${status === "Approved" ? "aprobada" : "rechazada"} correctamente.`
      );
      fetchSolicitudes();
    } catch (err) {
      console.error("Error al actualizar solicitud:", err);
      setError("Error al actualizar la solicitud.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Está seguro de eliminar esta solicitud?")) return;

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}/api/compensation-requests/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error("Error al eliminar solicitud");
      }

      setSuccess("Solicitud eliminada correctamente.");
      fetchSolicitudes();
    } catch (err) {
      console.error("Error al eliminar solicitud:", err);
      setError("Error al eliminar la solicitud.");
    }
  };

  const getStatusIndicator = (status) => {
    const statusConfig = {
      pending: { text: "Pendiente", icon: Clock, className: "pending" },
      approved: { text: "Aprobada", icon: CheckCircle, className: "approved" },
      rejected: { text: "Rechazada", icon: XCircle, className: "rejected" },
    };

    const config = statusConfig[status?.toLowerCase()] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <span className={`status-indicator ${config.className}`}>
        <Icon size={16} />
        {config.text}
      </span>
    );
  };

  const viewDetails = (solicitud) => {
    setSelectedRequest(solicitud);
    setShowDetailModal(true);
  };

  return (
    <div className="gestion-solicitudes-component">
      <div className="comp-header">
        <div>
          <h2>Gestión de Solicitudes de Compensación</h2>
          <p className="subtitle">
            Administre las solicitudes de compensación de días trabajados
          </p>
        </div>
        <div className="header-stats">
          <div className="stat-card pending">
            <span className="stat-value">
              {solicitudes.filter((s) => s.status === "Pending").length}
            </span>
            <span className="stat-label">Pendientes</span>
          </div>
          <div className="stat-card approved">
            <span className="stat-value">
              {solicitudes.filter((s) => s.status === "Approved").length}
            </span>
            <span className="stat-label">Aprobadas</span>
          </div>
          <div className="stat-card rejected">
            <span className="stat-value">
              {solicitudes.filter((s) => s.status === "Rejected").length}
            </span>
            <span className="stat-label">Rechazadas</span>
          </div>
        </div>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Cargando solicitudes...</p>
        </div>
      )}

      {error && <div className="error-msg">{error}</div>}
      {success && <div className="success-msg">{success}</div>}

      {!loading && solicitudes.length === 0 && (
        <div className="empty-state">
          <p>No hay solicitudes de compensación registradas.</p>
        </div>
      )}

      {!loading && solicitudes.length > 0 && (
        <div className="table-container">
          <table className="solicitudes-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Empleado</th>
                <th>Fecha Trabajada</th>
                <th>Día Solicitado</th>
                <th>Estado</th>
                <th>Aprobado Por</th>
                <th>Fecha Aprobación</th>
                <th>Justificación</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map((s) => (
                <tr key={s.id} data-status={s.status?.toLowerCase()}>
                  <td data-label="ID">#{s.id}</td>
                  <td data-label="Empleado">
                    {s.employee?.name || `ID: ${s.employeeId}`}
                  </td>
                  <td data-label="Fecha Trabajada">
                    {dayjs(s.workDate).format("DD/MM/YYYY")}
                  </td>
                  <td data-label="Día Solicitado">
                    {dayjs(s.requestedCompensationDate).format("DD/MM/YYYY")}
                  </td>
                  <td data-label="Estado">{getStatusIndicator(s.status)}</td>
                  <td data-label="Aprobado Por">
                    {s.approvedBy?.name || "-"}
                  </td>
                  <td data-label="Fecha Aprobación">
                    {s.approvalDate
                      ? dayjs(s.approvalDate).format("DD/MM/YYYY HH:mm")
                      : "-"}
                  </td>
                  <td data-label="Justificación" className="justification-cell">
                    {s.justification ? (
                      <span className="justification-text">{s.justification}</span>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td data-label="Acciones">
                    <div className="action-buttons">
                      <button
                        className="btn-icon btn-view"
                        onClick={() => viewDetails(s)}
                        title="Ver detalles"
                      >
                        <Eye size={16} />
                      </button>
                      {s.status === "Pending" &&
                        (userRole === "manager" || userRole === "superusuario") && (
                          <>
                            <button
                              className="btn-approve"
                              onClick={() => handleDecision(s.id, "Approved")}
                              title="Aprobar solicitud"
                            >
                              <CheckCircle size={16} />
                              Aprobar
                            </button>
                            <button
                              className="btn-reject"
                              onClick={() => handleDecision(s.id, "Rejected")}
                              title="Rechazar solicitud"
                            >
                              <XCircle size={16} />
                              Rechazar
                            </button>
                          </>
                        )}
                      {(userRole === "superusuario") && (
                        <button
                          className="btn-icon btn-delete"
                          onClick={() => handleDelete(s.id)}
                          title="Eliminar solicitud"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                      {s.status !== "Pending" &&
                        userRole !== "superusuario" && (
                          <span className="processed-label">Procesada</span>
                        )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedRequest && (
        <div
          className="comp-modal-overlay"
          onClick={() => setShowDetailModal(false)}
        >
          <div
            className="comp-modal-content detail-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="comp-modal-header">
              <h3>Detalle de Solicitud #{selectedRequest.id}</h3>
              <button
                className="close-btn"
                onClick={() => setShowDetailModal(false)}
              >
                ×
              </button>
            </div>
            <div className="comp-modal-body">
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Empleado:</label>
                  <span>
                    {selectedRequest.employee?.name ||
                      `ID: ${selectedRequest.employeeId}`}
                  </span>
                </div>
                <div className="detail-item">
                  <label>Estado:</label>
                  {getStatusIndicator(selectedRequest.status)}
                </div>
                <div className="detail-item">
                  <label>Fecha Trabajada:</label>
                  <span>
                    {dayjs(selectedRequest.workDate).format("DD/MM/YYYY")}
                  </span>
                </div>
                <div className="detail-item">
                  <label>Día de Compensación:</label>
                  <span>
                    {dayjs(selectedRequest.requestedCompensationDate).format(
                      "DD/MM/YYYY"
                    )}
                  </span>
                </div>
                {selectedRequest.approvedBy && (
                  <div className="detail-item">
                    <label>Aprobado Por:</label>
                    <span>{selectedRequest.approvedBy.name}</span>
                  </div>
                )}
                {selectedRequest.approvalDate && (
                  <div className="detail-item">
                    <label>Fecha de Aprobación:</label>
                    <span>
                      {dayjs(selectedRequest.approvalDate).format(
                        "DD/MM/YYYY HH:mm"
                      )}
                    </span>
                  </div>
                )}
                <div className="detail-item full-width">
                  <label>Justificación:</label>
                  <p className="justification-full">
                    {selectedRequest.justification || "Sin justificación"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
