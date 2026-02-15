import { useNavigate } from "react-router-dom";
import "./CertificationsPage.scss";
import {
  FileText,
  ArrowLeft,
  Download,
  Clock,
  CheckCircle,
  Plus,
  Edit3,
} from "lucide-react";
import { useState } from "react";

const CertificationsPage = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [certifications, setCertifications] = useState([
    {
      id: 1,
      type: "Certificado Laboral",
      employee: "Juan Pérez",
      requestDate: "2026-01-15",
      status: "ready",
      description: "Certificación de vinculación laboral",
    },
    {
      id: 2,
      type: "Constancia de Ingresos",
      employee: "María García",
      requestDate: "2026-01-14",
      status: "processing",
      description: "Constancia de ingresos y retenciones",
    },
    {
      id: 3,
      type: "Certificado Laboral",
      employee: "Carlos López",
      requestDate: "2026-01-12",
      status: "ready",
      description: "Certificación para trámite bancario",
    },
  ]);

  const [formData, setFormData] = useState({
    type: "Certificado Laboral",
    description: "",
    employee: "",
  });

  const handleDownload = (cert) => {
    // Generate simple text content for the certificate
    const content = `
======================================
       ${cert.type.toUpperCase()}
======================================

Empleado: ${cert.employee}
Fecha de solicitud: ${new Date(cert.requestDate).toLocaleDateString("es-CO")}
Descripción: ${cert.description}
Estado: Listo para descarga

Fecha de generación: ${new Date().toLocaleDateString("es-CO")}

--------------------------------------
SYNAPTICA SGI - Gestión de Nómina
Este documento ha sido generado automáticamente.
======================================
    `;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${cert.type.replace(/\s+/g, "_")}_${cert.employee.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCert) {
      setCertifications(
        certifications.map((c) =>
          c.id === editingCert.id ? { ...c, ...formData } : c,
        ),
      );
      setEditingCert(null);
    } else {
      const newCert = {
        id: certifications.length + 1,
        ...formData,
        employee: formData.employee || "Usuario Actual",
        requestDate: new Date().toISOString().split("T")[0],
        status: "processing",
      };
      setCertifications([newCert, ...certifications]);
    }
    setShowModal(false);
    setFormData({ type: "Certificado Laboral", description: "", employee: "" });
  };

  const handleEdit = (cert) => {
    setEditingCert(cert);
    setFormData({
      type: cert.type,
      description: cert.description,
      employee: cert.employee,
    });
    setShowModal(true);
  };

  const handleNewRequest = () => {
    setEditingCert(null);
    setFormData({ type: "Certificado Laboral", description: "", employee: "" });
    setShowModal(true);
  };

  const stats = {
    pending: certifications.filter((c) => c.status === "processing").length,
    ready: certifications.filter((c) => c.status === "ready").length,
    totalGenerated: 156,
  };

  const getStatusBadge = (status) => {
    const badges = {
      processing: { class: "processing", text: "En proceso", icon: Clock },
      ready: { class: "ready", text: "Listo", icon: CheckCircle },
    };
    const badge = badges[status] || badges.processing;
    const Icon = badge.icon;
    return (
      <span className={`status-badge ${badge.class}`}>
        <Icon size={14} />
        {badge.text}
      </span>
    );
  };

  return (
    <div className="certifications-page">
      <header className="page-header">
        <button className="back-button" onClick={() => navigate("/payroll")}>
          <ArrowLeft size={20} />
          <span>Volver a Nómina</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <FileText size={28} />
          </div>
          <div className="header-text">
            <h1>Certificaciones Laborales</h1>
            <p>Solicitud de certificados y constancias laborales</p>
          </div>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <Clock size={24} className="stat-icon warning" />
          <div className="stat-info">
            <span className="stat-value">{stats.pending}</span>
            <span className="stat-label">En Proceso</span>
          </div>
        </div>
        <div className="stat-card">
          <CheckCircle size={24} className="stat-icon success" />
          <div className="stat-info">
            <span className="stat-value">{stats.ready}</span>
            <span className="stat-label">Listos para Descargar</span>
          </div>
        </div>
        <div className="stat-card">
          <FileText size={24} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-value">{stats.totalGenerated}</span>
            <span className="stat-label">Total Generados</span>
          </div>
        </div>
      </div>

      <div className="content-header">
        <h2>Solicitudes de Certificados</h2>
        <button className="btn-primary" onClick={handleNewRequest}>
          <Plus size={18} />
          Solicitar Certificado
        </button>
      </div>

      <div className="certifications-list">
        {certifications.length === 0 ? (
          <div className="empty-state">
            <FileText size={48} />
            <h3>No hay certificaciones</h3>
            <p>No se encontraron solicitudes de certificados</p>
          </div>
        ) : (
          certifications.map((cert) => (
            <div key={cert.id} className="cert-card">
              <div className="cert-header">
                <div className="cert-info">
                  <span className="cert-type">{cert.type}</span>
                  <span className="cert-employee">{cert.employee}</span>
                </div>
                {getStatusBadge(cert.status)}
              </div>
              <div className="cert-body">
                <p className="cert-description">{cert.description}</p>
                <span className="cert-date">
                  Solicitado el{" "}
                  {new Date(cert.requestDate).toLocaleDateString("es-CO")}
                </span>
              </div>
              <div className="cert-footer">
                {cert.status === "ready" && (
                  <button
                    className="btn-download"
                    onClick={() => handleDownload(cert)}
                  >
                    <Download size={16} />
                    Descargar
                  </button>
                )}
                <button className="btn-edit" onClick={() => handleEdit(cert)}>
                  <Edit3 size={16} />
                  Editar
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                {editingCert ? "Editar Certificado" : "Solicitar Certificado"}
              </h2>
              <button
                className="close-button"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Tipo de Certificado</label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    required
                  >
                    <option value="Certificado Laboral">
                      Certificado Laboral
                    </option>
                    <option value="Constancia de Ingresos">
                      Constancia de Ingresos
                    </option>
                    <option value="Certificado de Retenciones">
                      Certificado de Retenciones
                    </option>
                    <option value="Constancia de Tiempo Laborado">
                      Constancia de Tiempo Laborado
                    </option>
                    <option value="Certificado de Cargo">
                      Certificado de Cargo
                    </option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Empleado</label>
                  <input
                    type="text"
                    placeholder="Nombre del empleado"
                    value={formData.employee}
                    onChange={(e) =>
                      setFormData({ ...formData, employee: e.target.value })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Descripción / Motivo</label>
                  <textarea
                    placeholder="Describa el motivo de la solicitud..."
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={3}
                    required
                  />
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
                    {editingCert ? "Guardar Cambios" : "Solicitar Certificado"}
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

export default CertificationsPage;
