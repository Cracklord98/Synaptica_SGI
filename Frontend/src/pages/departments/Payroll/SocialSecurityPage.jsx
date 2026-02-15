import { useNavigate } from "react-router-dom";
import "./SocialSecurityPage.scss";
import {
  Shield,
  ArrowLeft,
  Users,
  Heart,
  Clock,
  CheckCircle,
  AlertTriangle,
  Edit3,
  DollarSign,
  X,
} from "lucide-react";
import { useState } from "react";

const SocialSecurityPage = () => {
  const navigate = useNavigate();

  const stats = {
    employees: 120,
    upToDate: 115,
    pending: 5,
    lastPayment: "2026-01-05",
  };

  const [contributions, setContributions] = useState([
    {
      id: 1,
      type: "Salud (EPS)",
      entity: "Sura",
      rate: "12.5%",
      employerRate: "8.5%",
      employeeRate: "4%",
      status: "paid",
    },
    {
      id: 2,
      type: "Pensión (AFP)",
      entity: "Porvenir",
      rate: "16%",
      employerRate: "12%",
      employeeRate: "4%",
      status: "paid",
    },
    {
      id: 3,
      type: "Riesgos Laborales (ARL)",
      entity: "Positiva",
      rate: "0.522%",
      employerRate: "0.522%",
      employeeRate: "0%",
      status: "paid",
    },
    {
      id: 4,
      type: "Caja de Compensación",
      entity: "Compensar",
      rate: "4%",
      employerRate: "4%",
      employeeRate: "0%",
      status: "paid",
    },
    {
      id: 5,
      type: "ICBF",
      entity: "ICBF",
      rate: "3%",
      employerRate: "3%",
      employeeRate: "0%",
      status: "pending",
    },
    {
      id: 6,
      type: "SENA",
      entity: "SENA",
      rate: "2%",
      employerRate: "2%",
      employeeRate: "0%",
      status: "pending",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    entity: "",
    rate: "",
    employerRate: "",
    employeeRate: "",
  });

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      entity: item.entity,
      rate: item.rate.replace("%", ""),
      employerRate: item.employerRate.replace("%", ""),
      employeeRate: item.employeeRate.replace("%", ""),
    });
    setShowModal(true);
  };

  const handleMarkPaid = (id) => {
    setContributions(
      contributions.map((c) => (c.id === id ? { ...c, status: "paid" } : c)),
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    setContributions(
      contributions.map((c) =>
        c.id === editingItem.id
          ? {
              ...c,
              entity: formData.entity,
              rate: `${formData.rate}%`,
              employerRate: `${formData.employerRate}%`,
              employeeRate: `${formData.employeeRate}%`,
            }
          : c,
      ),
    );
    setShowModal(false);
    setEditingItem(null);
  };

  return (
    <div className="social-security-page">
      <header className="page-header">
        <button className="back-button" onClick={() => navigate("/payroll")}>
          <ArrowLeft size={20} />
          <span>Volver a Nómina</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <Shield size={28} />
          </div>
          <div className="header-text">
            <h1>Seguridad Social</h1>
            <p>Aportes a salud, pensión y riesgos laborales</p>
          </div>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <Users size={24} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-value">{stats.employees}</span>
            <span className="stat-label">Empleados Activos</span>
          </div>
        </div>
        <div className="stat-card">
          <CheckCircle size={24} className="stat-icon success" />
          <div className="stat-info">
            <span className="stat-value">{stats.upToDate}</span>
            <span className="stat-label">Al Día</span>
          </div>
        </div>
        <div className="stat-card">
          <AlertTriangle size={24} className="stat-icon warning" />
          <div className="stat-info">
            <span className="stat-value">{stats.pending}</span>
            <span className="stat-label">Pendientes</span>
          </div>
        </div>
        <div className="stat-card">
          <Clock size={24} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-value">
              {new Date(stats.lastPayment).toLocaleDateString("es-CO")}
            </span>
            <span className="stat-label">Último Pago</span>
          </div>
        </div>
      </div>

      <div className="content-header">
        <h2>Aportes y Contribuciones</h2>
      </div>

      <div className="contributions-table">
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Entidad</th>
              <th>Tasa Total</th>
              <th>Empleador</th>
              <th>Empleado</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {contributions.map((item) => (
              <tr key={item.id}>
                <td className="type-cell">
                  <Heart size={16} />
                  <span>{item.type}</span>
                </td>
                <td>{item.entity}</td>
                <td className="rate-cell">{item.rate}</td>
                <td>{item.employerRate}</td>
                <td>{item.employeeRate}</td>
                <td>
                  <span className={`status-badge ${item.status}`}>
                    {item.status === "paid" ? (
                      <>
                        <CheckCircle size={14} /> Pagado
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={14} /> Pendiente
                      </>
                    )}
                  </span>
                </td>
                <td className="actions-cell">
                  <button
                    className="btn-action edit"
                    onClick={() => handleEdit(item)}
                    title="Editar"
                  >
                    <Edit3 size={15} />
                  </button>
                  {item.status === "pending" && (
                    <button
                      className="btn-action pay"
                      onClick={() => handleMarkPaid(item.id)}
                      title="Registrar Pago"
                    >
                      <DollarSign size={15} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && editingItem && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Editar {editingItem.type}</h2>
              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSave}>
                <div className="form-group">
                  <label>Entidad</label>
                  <input
                    type="text"
                    value={formData.entity}
                    onChange={(e) =>
                      setFormData({ ...formData, entity: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Tasa Total (%)</label>
                    <input
                      type="text"
                      value={formData.rate}
                      onChange={(e) =>
                        setFormData({ ...formData, rate: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Empleador (%)</label>
                    <input
                      type="text"
                      value={formData.employerRate}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          employerRate: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Empleado (%)</label>
                    <input
                      type="text"
                      value={formData.employeeRate}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          employeeRate: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>
                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-cancel"
                    onClick={() => setShowModal(false)}
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="btn-submit">
                    Guardar Cambios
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

export default SocialSecurityPage;
