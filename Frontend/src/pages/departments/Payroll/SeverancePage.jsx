import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SeverancePage.scss";
import {
  DollarSign,
  ArrowLeft,
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
} from "lucide-react";

const SeverancePage = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [requests, setRequests] = useState([
    {
      id: 1,
      employee: "Ana Torres",
      type: "Retiro parcial",
      amount: 4500000,
      purpose: "Mejora de vivienda",
      requestDate: "2026-01-10",
      status: "approved",
    },
    {
      id: 2,
      employee: "Luis Martínez",
      type: "Retiro total",
      amount: 8200000,
      purpose: "Educación superior",
      requestDate: "2026-01-15",
      status: "pending",
    },
    {
      id: 3,
      employee: "Carmen Díaz",
      type: "Retiro parcial",
      amount: 3100000,
      purpose: "Mejora de vivienda",
      requestDate: "2026-01-08",
      status: "approved",
    },
  ]);

  const [formData, setFormData] = useState({
    type: "Retiro parcial",
    amount: "",
    purpose: "Mejora de vivienda",
    notes: "",
  });

  const stats = {
    totalFund: 156000000,
    pendingRequests: 2,
    approvedThisYear: 15,
    avgProcessTime: 5,
  };

  const formatCurrency = (value) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);

  const getStatusBadge = (status) => {
    const badges = {
      pending: { class: "pending", text: "Pendiente", icon: AlertCircle },
      approved: { class: "approved", text: "Aprobada", icon: CheckCircle },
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

  return (
    <div className="severance-page">
      <header className="page-header">
        <button className="back-button" onClick={() => navigate("/payroll")}>
          <ArrowLeft size={20} />
          <span>Volver a Nómina</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <DollarSign size={28} />
          </div>
          <div className="header-text">
            <h1>Cesantías</h1>
            <p>Liquidación y retiro de cesantías</p>
          </div>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <DollarSign size={24} className="stat-icon highlight" />
          <div className="stat-info">
            <span className="stat-value">
              {formatCurrency(stats.totalFund)}
            </span>
            <span className="stat-label">Fondo Total</span>
          </div>
        </div>
        <div className="stat-card">
          <Clock size={24} className="stat-icon warning" />
          <div className="stat-info">
            <span className="stat-value">{stats.pendingRequests}</span>
            <span className="stat-label">Solicitudes Pendientes</span>
          </div>
        </div>
        <div className="stat-card">
          <CheckCircle size={24} className="stat-icon success" />
          <div className="stat-info">
            <span className="stat-value">{stats.approvedThisYear}</span>
            <span className="stat-label">Aprobadas este Año</span>
          </div>
        </div>
        <div className="stat-card">
          <Calendar size={24} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-value">{stats.avgProcessTime} días</span>
            <span className="stat-label">Tiempo Promedio</span>
          </div>
        </div>
      </div>

      <div className="content-header">
        <h2>Solicitudes de Retiro</h2>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          Nueva Solicitud
        </button>
      </div>

      <div className="requests-list">
        {requests.length === 0 ? (
          <div className="empty-state">
            <DollarSign size={48} />
            <h3>No hay solicitudes</h3>
            <p>No se encontraron solicitudes de retiro de cesantías</p>
          </div>
        ) : (
          requests.map((req) => (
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
                  <DollarSign size={16} />
                  <span>{formatCurrency(req.amount)}</span>
                </div>
                <div className="info-item">
                  <FileText size={16} />
                  <span>{req.purpose}</span>
                </div>
                <div className="info-item">
                  <Calendar size={16} />
                  <span>
                    {new Date(req.requestDate).toLocaleDateString("es-CO")}
                  </span>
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
              <h2>Nueva Solicitud de Cesantías</h2>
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
                const newRequest = {
                  id: requests.length + 1,
                  employee: "Usuario Actual",
                  type: formData.type,
                  amount: Number(formData.amount),
                  purpose: formData.purpose,
                  requestDate: new Date().toISOString().split("T")[0],
                  status: "pending",
                };
                setRequests([newRequest, ...requests]);
                setShowModal(false);
                setFormData({
                  type: "Retiro parcial",
                  amount: "",
                  purpose: "Mejora de vivienda",
                  notes: "",
                });
              }}
            >
              <div className="form-group">
                <label>Tipo de Retiro</label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                >
                  <option value="Retiro parcial">Retiro Parcial</option>
                  <option value="Retiro total">Retiro Total</option>
                </select>
              </div>
              <div className="form-group">
                <label>Monto Solicitado (COP)</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  placeholder="Ej: 5000000"
                  min="0"
                  required
                />
              </div>
              <div className="form-group">
                <label>Propósito</label>
                <select
                  value={formData.purpose}
                  onChange={(e) =>
                    setFormData({ ...formData, purpose: e.target.value })
                  }
                >
                  <option value="Mejora de vivienda">Mejora de vivienda</option>
                  <option value="Compra de vivienda">Compra de vivienda</option>
                  <option value="Educación superior">Educación superior</option>
                  <option value="Pago de impuestos">Pago de impuestos</option>
                </select>
              </div>
              <div className="form-group">
                <label>Notas adicionales (opcional)</label>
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

export default SeverancePage;
