import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MarketingDashboard.scss";
import {
  TrendingUp,
  Users,
  DollarSign,
  Target,
  Phone,
  Mail,
  Globe,
  Award,
  ArrowLeft,
  Plus,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  X,
} from "lucide-react";

const MarketingDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("prospects");
  const [showProspectModal, setShowProspectModal] = useState(false);
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [prospectForm, setProspectForm] = useState({
    company: "",
    contact: "",
    email: "",
    phone: "",
    channel: "LinkedIn",
    stage: "Contacto inicial",
    value: "",
  });
  const [caseForm, setCaseForm] = useState({
    client: "",
    industry: "",
    challenge: "",
    solution: "",
    results: "",
    testimonial: "",
    value: "",
  });

  // KPIs de Marketing
  const marketingKPIs = {
    prospects: { value: 156, change: 12, trend: "up" },
    conversion: { value: 23.5, change: 3.2, trend: "up" },
    investment: { value: 45000000, change: -5, trend: "down" },
    roi: { value: 340, change: 15, trend: "up" },
  };

  // Prospectos de ejemplo
  const [prospects, setProspects] = useState([
    {
      id: 1,
      company: "Tech Solutions S.A.S",
      contact: "Andrea Martínez",
      email: "andrea@techsolutions.co",
      phone: "+57 300 123 4567",
      channel: "LinkedIn",
      status: "qualified",
      value: 15000000,
      lastContact: "2026-01-18",
      stage: "Propuesta",
    },
    {
      id: 2,
      company: "Innovatech Colombia",
      contact: "Carlos Rodríguez",
      email: "carlos@innovatech.com",
      phone: "+57 310 987 6543",
      channel: "Referido",
      status: "new",
      value: 8500000,
      lastContact: "2026-01-17",
      stage: "Contacto inicial",
    },
    {
      id: 3,
      company: "Digital Factory",
      contact: "María López",
      email: "maria@digitalfactory.co",
      phone: "+57 320 456 7890",
      channel: "Google Ads",
      status: "negotiation",
      value: 25000000,
      lastContact: "2026-01-15",
      stage: "Negociación",
    },
    {
      id: 4,
      company: "CloudNet Services",
      contact: "Juan Pablo García",
      email: "jp@cloudnet.co",
      phone: "+57 315 111 2222",
      channel: "Evento",
      status: "closed",
      value: 35000000,
      lastContact: "2026-01-10",
      stage: "Cerrado ganado",
    },
  ]);

  // Canales de contacto
  const channels = [
    {
      name: "Google Ads",
      leads: 45,
      conversion: 18,
      investment: 15000000,
      color: "#ea4335",
    },
    {
      name: "LinkedIn",
      leads: 32,
      conversion: 28,
      investment: 8000000,
      color: "#0077b5",
    },
    {
      name: "Facebook",
      leads: 28,
      conversion: 12,
      investment: 5000000,
      color: "#1877f2",
    },
    {
      name: "Referidos",
      leads: 25,
      conversion: 45,
      investment: 0,
      color: "#10b981",
    },
    {
      name: "Email Marketing",
      leads: 18,
      conversion: 22,
      investment: 2000000,
      color: "#f59e0b",
    },
    {
      name: "Eventos",
      leads: 8,
      conversion: 35,
      investment: 15000000,
      color: "#8b5cf6",
    },
  ];

  // Inversión en pauta
  const campaignInvestment = [
    { month: "Ago", value: 38000000 },
    { month: "Sep", value: 42000000 },
    { month: "Oct", value: 35000000 },
    { month: "Nov", value: 48000000 },
    { month: "Dic", value: 52000000 },
    { month: "Ene", value: 45000000 },
  ];

  // Casos de éxito
  const [successCases, setSuccessCases] = useState([
    {
      id: 1,
      client: "Grupo Empresarial ABC",
      industry: "Manufactura",
      challenge: "Optimización de procesos de producción",
      solution: "Implementación de sistema ERP personalizado",
      results: "Reducción del 35% en tiempos de producción",
      testimonial: "La solución superó nuestras expectativas...",
      image: "https://via.placeholder.com/100",
      value: 150000000,
    },
    {
      id: 2,
      client: "Retail Colombia",
      industry: "Comercio",
      challenge: "Gestión de inventario multicanal",
      solution: "Plataforma omnicanal integrada",
      results: "Incremento del 45% en ventas online",
      testimonial: "Transformaron completamente nuestra operación...",
      image: "https://via.placeholder.com/100",
      value: 85000000,
    },
    {
      id: 3,
      client: "Finanzas Plus",
      industry: "Servicios Financieros",
      challenge: "Automatización de procesos de crédito",
      solution: "Motor de decisiones con IA",
      results: "Aprobación 60% más rápida",
      testimonial: "Revolucionaron nuestro proceso de aprobación...",
      image: "https://via.placeholder.com/100",
      value: 200000000,
    },
  ]);

  const getStatusBadge = (status) => {
    const badges = {
      new: { class: "new", text: "Nuevo" },
      qualified: { class: "qualified", text: "Calificado" },
      negotiation: { class: "negotiation", text: "Negociación" },
      closed: { class: "closed", text: "Cerrado" },
      lost: { class: "lost", text: "Perdido" },
    };
    return badges[status] || badges.new;
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const handleProspectSubmit = (e) => {
    e.preventDefault();
    const statusMap = {
      "Contacto inicial": "new",
      Propuesta: "qualified",
      Negociación: "negotiation",
      "Cerrado ganado": "closed",
    };
    const newProspect = {
      id: prospects.length + 1,
      company: prospectForm.company,
      contact: prospectForm.contact,
      email: prospectForm.email,
      phone: prospectForm.phone,
      channel: prospectForm.channel,
      status: statusMap[prospectForm.stage] || "new",
      value: Number(prospectForm.value) || 0,
      lastContact: new Date().toISOString().split("T")[0],
      stage: prospectForm.stage,
    };
    setProspects([newProspect, ...prospects]);
    setShowProspectModal(false);
    setProspectForm({
      company: "",
      contact: "",
      email: "",
      phone: "",
      channel: "LinkedIn",
      stage: "Contacto inicial",
      value: "",
    });
  };

  const handleCaseSubmit = (e) => {
    e.preventDefault();
    const newCase = {
      id: successCases.length + 1,
      client: caseForm.client,
      industry: caseForm.industry,
      challenge: caseForm.challenge,
      solution: caseForm.solution,
      results: caseForm.results,
      testimonial: caseForm.testimonial,
      value: Number(caseForm.value) || 0,
    };
    setSuccessCases([newCase, ...successCases]);
    setShowCaseModal(false);
    setCaseForm({
      client: "",
      industry: "",
      challenge: "",
      solution: "",
      results: "",
      testimonial: "",
      value: "",
    });
  };

  return (
    <div className="marketing-dashboard">
      <header className="page-header">
        <button className="back-button" onClick={() => navigate("/home")}>
          <ArrowLeft size={20} />
          <span>Volver al menú</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <TrendingUp size={28} />
          </div>
          <div className="header-text">
            <h1>Marketing</h1>
            <p>Gestión de prospectos, canales e inversión publicitaria</p>
          </div>
        </div>
      </header>

      {/* KPIs principales */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <Users size={20} />
            <span className={`trend ${marketingKPIs.prospects.trend}`}>
              {marketingKPIs.prospects.trend === "up" ? (
                <ArrowUpRight size={16} />
              ) : (
                <ArrowDownRight size={16} />
              )}
              {marketingKPIs.prospects.change}%
            </span>
          </div>
          <div className="kpi-value">{marketingKPIs.prospects.value}</div>
          <div className="kpi-label">Prospectos Activos</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-header">
            <Target size={20} />
            <span className={`trend ${marketingKPIs.conversion.trend}`}>
              {marketingKPIs.conversion.trend === "up" ? (
                <ArrowUpRight size={16} />
              ) : (
                <ArrowDownRight size={16} />
              )}
              {marketingKPIs.conversion.change}%
            </span>
          </div>
          <div className="kpi-value">{marketingKPIs.conversion.value}%</div>
          <div className="kpi-label">Tasa de Conversión</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-header">
            <DollarSign size={20} />
            <span className={`trend ${marketingKPIs.investment.trend}`}>
              {marketingKPIs.investment.trend === "up" ? (
                <ArrowUpRight size={16} />
              ) : (
                <ArrowDownRight size={16} />
              )}
              {Math.abs(marketingKPIs.investment.change)}%
            </span>
          </div>
          <div className="kpi-value">
            {formatCurrency(marketingKPIs.investment.value)}
          </div>
          <div className="kpi-label">Inversión en Pauta</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-header">
            <BarChart3 size={20} />
            <span className={`trend ${marketingKPIs.roi.trend}`}>
              {marketingKPIs.roi.trend === "up" ? (
                <ArrowUpRight size={16} />
              ) : (
                <ArrowDownRight size={16} />
              )}
              {marketingKPIs.roi.change}%
            </span>
          </div>
          <div className="kpi-value">{marketingKPIs.roi.value}%</div>
          <div className="kpi-label">ROI de Marketing</div>
        </div>
      </div>

      {/* Tabs de contenido */}
      <div className="content-tabs">
        <button
          className={`tab ${activeTab === "prospects" ? "active" : ""}`}
          onClick={() => setActiveTab("prospects")}
        >
          <Users size={18} />
          Prospectos
        </button>
        <button
          className={`tab ${activeTab === "channels" ? "active" : ""}`}
          onClick={() => setActiveTab("channels")}
        >
          <Globe size={18} />
          Canales
        </button>
        <button
          className={`tab ${activeTab === "investment" ? "active" : ""}`}
          onClick={() => setActiveTab("investment")}
        >
          <DollarSign size={18} />
          Inversión
        </button>
        <button
          className={`tab ${activeTab === "success" ? "active" : ""}`}
          onClick={() => setActiveTab("success")}
        >
          <Award size={18} />
          Casos de Éxito
        </button>
      </div>

      {/* Contenido por tab */}
      <div className="tab-content">
        {activeTab === "prospects" && (
          <div className="prospects-section">
            <div className="section-header">
              <h2>Seguimiento de Prospectos</h2>
              <button
                className="btn-primary"
                onClick={() => setShowProspectModal(true)}
              >
                <Plus size={18} />
                Nuevo Prospecto
              </button>
            </div>

            {/* Pipeline visual */}
            <div className="pipeline">
              <div className="pipeline-stage">
                <div className="stage-header">
                  <span className="stage-name">Contacto Inicial</span>
                  <span className="stage-count">
                    {
                      prospects.filter((p) => p.stage === "Contacto inicial")
                        .length
                    }
                  </span>
                </div>
                <div className="stage-value">
                  {formatCurrency(
                    prospects
                      .filter((p) => p.stage === "Contacto inicial")
                      .reduce((acc, p) => acc + p.value, 0),
                  )}
                </div>
              </div>
              <div className="pipeline-stage">
                <div className="stage-header">
                  <span className="stage-name">Propuesta</span>
                  <span className="stage-count">
                    {prospects.filter((p) => p.stage === "Propuesta").length}
                  </span>
                </div>
                <div className="stage-value">
                  {formatCurrency(
                    prospects
                      .filter((p) => p.stage === "Propuesta")
                      .reduce((acc, p) => acc + p.value, 0),
                  )}
                </div>
              </div>
              <div className="pipeline-stage">
                <div className="stage-header">
                  <span className="stage-name">Negociación</span>
                  <span className="stage-count">
                    {prospects.filter((p) => p.stage === "Negociación").length}
                  </span>
                </div>
                <div className="stage-value">
                  {formatCurrency(
                    prospects
                      .filter((p) => p.stage === "Negociación")
                      .reduce((acc, p) => acc + p.value, 0),
                  )}
                </div>
              </div>
              <div className="pipeline-stage closed-won">
                <div className="stage-header">
                  <span className="stage-name">Cerrado Ganado</span>
                  <span className="stage-count">
                    {
                      prospects.filter((p) => p.stage === "Cerrado ganado")
                        .length
                    }
                  </span>
                </div>
                <div className="stage-value">
                  {formatCurrency(
                    prospects
                      .filter((p) => p.stage === "Cerrado ganado")
                      .reduce((acc, p) => acc + p.value, 0),
                  )}
                </div>
              </div>
            </div>

            {/* Lista de prospectos */}
            <div className="prospects-table">
              {prospects.length === 0 ? (
                <div className="empty-state">
                  <Users size={48} />
                  <h3>No hay prospectos</h3>
                  <p>
                    Agrega tu primer prospecto para comenzar el seguimiento.
                  </p>
                </div>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Empresa</th>
                      <th>Contacto</th>
                      <th>Canal</th>
                      <th>Etapa</th>
                      <th>Valor</th>
                      <th>Último Contacto</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prospects.map((prospect) => (
                      <tr key={prospect.id}>
                        <td>
                          <div className="company-cell">
                            <strong>{prospect.company}</strong>
                          </div>
                        </td>
                        <td>
                          <div className="contact-cell">
                            <span>{prospect.contact}</span>
                            <span className="contact-email">
                              {prospect.email}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className="channel-badge">
                            {prospect.channel}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`status-badge ${getStatusBadge(prospect.status).class}`}
                          >
                            {prospect.stage}
                          </span>
                        </td>
                        <td className="value-cell">
                          {formatCurrency(prospect.value)}
                        </td>
                        <td>
                          {new Date(prospect.lastContact).toLocaleDateString(
                            "es-CO",
                          )}
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-icon" title="Llamar">
                              <Phone size={16} />
                            </button>
                            <button className="btn-icon" title="Email">
                              <Mail size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {activeTab === "channels" && (
          <div className="channels-section">
            <div className="section-header">
              <h2>Canales de Contacto</h2>
            </div>
            <div className="channels-grid">
              {channels.map((channel, index) => (
                <div key={index} className="channel-card">
                  <div
                    className="channel-indicator"
                    style={{ backgroundColor: channel.color }}
                  ></div>
                  <div className="channel-content">
                    <h3>{channel.name}</h3>
                    <div className="channel-metrics">
                      <div className="metric">
                        <span className="metric-value">{channel.leads}</span>
                        <span className="metric-label">Leads</span>
                      </div>
                      <div className="metric">
                        <span className="metric-value">
                          {channel.conversion}%
                        </span>
                        <span className="metric-label">Conversión</span>
                      </div>
                      <div className="metric">
                        <span className="metric-value">
                          {channel.investment > 0
                            ? formatCurrency(channel.investment)
                            : "Orgánico"}
                        </span>
                        <span className="metric-label">Inversión</span>
                      </div>
                    </div>
                    <div className="channel-bar">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${channel.conversion}%`,
                          backgroundColor: channel.color,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "investment" && (
          <div className="investment-section">
            <div className="section-header">
              <h2>Inversión en Pauta</h2>
            </div>
            <div className="investment-chart">
              <div className="chart-container">
                {campaignInvestment.map((item, index) => (
                  <div key={index} className="chart-bar-container">
                    <div
                      className="chart-bar"
                      style={{
                        height: `${(item.value / 55000000) * 100}%`,
                      }}
                    >
                      <span className="bar-value">
                        {formatCurrency(item.value)}
                      </span>
                    </div>
                    <span className="bar-label">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="investment-breakdown">
              <h3>Distribución por Canal</h3>
              <div className="breakdown-list">
                {channels
                  .filter((c) => c.investment > 0)
                  .sort((a, b) => b.investment - a.investment)
                  .map((channel, index) => (
                    <div key={index} className="breakdown-item">
                      <div className="breakdown-header">
                        <span
                          className="breakdown-color"
                          style={{ backgroundColor: channel.color }}
                        ></span>
                        <span className="breakdown-name">{channel.name}</span>
                      </div>
                      <div className="breakdown-value">
                        {formatCurrency(channel.investment)}
                      </div>
                      <div className="breakdown-bar">
                        <div
                          className="bar-fill"
                          style={{
                            width: `${(channel.investment / 45000000) * 100}%`,
                            backgroundColor: channel.color,
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "success" && (
          <div className="success-section">
            <div className="section-header">
              <h2>Casos de Éxito</h2>
              <button
                className="btn-primary"
                onClick={() => setShowCaseModal(true)}
              >
                <Plus size={18} />
                Agregar Caso
              </button>
            </div>
            <div className="success-grid">
              {successCases.length === 0 ? (
                <div className="empty-state">
                  <Award size={48} />
                  <h3>No hay casos de éxito</h3>
                  <p>
                    Agrega tu primer caso de éxito para destacar logros con
                    clientes.
                  </p>
                </div>
              ) : (
                successCases.map((caseItem) => (
                  <div key={caseItem.id} className="success-card">
                    <div className="success-header">
                      <div className="client-info">
                        <h3>{caseItem.client}</h3>
                        <span className="industry">{caseItem.industry}</span>
                      </div>
                      <div className="case-value">
                        {formatCurrency(caseItem.value)}
                      </div>
                    </div>
                    <div className="success-body">
                      <div className="case-section">
                        <h4>Desafío</h4>
                        <p>{caseItem.challenge}</p>
                      </div>
                      <div className="case-section">
                        <h4>Solución</h4>
                        <p>{caseItem.solution}</p>
                      </div>
                      <div className="case-section results">
                        <h4>Resultados</h4>
                        <p>{caseItem.results}</p>
                      </div>
                    </div>
                    <div className="success-footer">
                      <blockquote>
                        &quot;{caseItem.testimonial}&quot;
                      </blockquote>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal Nuevo Prospecto */}
      {showProspectModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowProspectModal(false)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Nuevo Prospecto</h2>
              <button
                className="close-button"
                onClick={() => setShowProspectModal(false)}
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleProspectSubmit}>
              <div className="form-group">
                <label>Empresa</label>
                <input
                  type="text"
                  value={prospectForm.company}
                  onChange={(e) =>
                    setProspectForm({
                      ...prospectForm,
                      company: e.target.value,
                    })
                  }
                  placeholder="Nombre de la empresa"
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Contacto</label>
                  <input
                    type="text"
                    value={prospectForm.contact}
                    onChange={(e) =>
                      setProspectForm({
                        ...prospectForm,
                        contact: e.target.value,
                      })
                    }
                    placeholder="Nombre del contacto"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Teléfono</label>
                  <input
                    type="tel"
                    value={prospectForm.phone}
                    onChange={(e) =>
                      setProspectForm({
                        ...prospectForm,
                        phone: e.target.value,
                      })
                    }
                    placeholder="+57 300 000 0000"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={prospectForm.email}
                  onChange={(e) =>
                    setProspectForm({ ...prospectForm, email: e.target.value })
                  }
                  placeholder="correo@empresa.com"
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Canal</label>
                  <select
                    value={prospectForm.channel}
                    onChange={(e) =>
                      setProspectForm({
                        ...prospectForm,
                        channel: e.target.value,
                      })
                    }
                  >
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="Google Ads">Google Ads</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Referido">Referido</option>
                    <option value="Email Marketing">Email Marketing</option>
                    <option value="Evento">Evento</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Etapa</label>
                  <select
                    value={prospectForm.stage}
                    onChange={(e) =>
                      setProspectForm({
                        ...prospectForm,
                        stage: e.target.value,
                      })
                    }
                  >
                    <option value="Contacto inicial">Contacto Inicial</option>
                    <option value="Propuesta">Propuesta</option>
                    <option value="Negociación">Negociación</option>
                    <option value="Cerrado ganado">Cerrado Ganado</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Valor Estimado (COP)</label>
                <input
                  type="number"
                  value={prospectForm.value}
                  onChange={(e) =>
                    setProspectForm({ ...prospectForm, value: e.target.value })
                  }
                  placeholder="15000000"
                  min="0"
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowProspectModal(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Agregar Prospecto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Nuevo Caso de Éxito */}
      {showCaseModal && (
        <div className="modal-overlay" onClick={() => setShowCaseModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Nuevo Caso de Éxito</h2>
              <button
                className="close-button"
                onClick={() => setShowCaseModal(false)}
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleCaseSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Cliente</label>
                  <input
                    type="text"
                    value={caseForm.client}
                    onChange={(e) =>
                      setCaseForm({ ...caseForm, client: e.target.value })
                    }
                    placeholder="Nombre del cliente"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Industria</label>
                  <input
                    type="text"
                    value={caseForm.industry}
                    onChange={(e) =>
                      setCaseForm({ ...caseForm, industry: e.target.value })
                    }
                    placeholder="Ej: Manufactura, Finanzas..."
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Desafío</label>
                <textarea
                  value={caseForm.challenge}
                  onChange={(e) =>
                    setCaseForm({ ...caseForm, challenge: e.target.value })
                  }
                  placeholder="Describa el desafío que enfrentó el cliente..."
                  rows={2}
                  required
                />
              </div>
              <div className="form-group">
                <label>Solución</label>
                <textarea
                  value={caseForm.solution}
                  onChange={(e) =>
                    setCaseForm({ ...caseForm, solution: e.target.value })
                  }
                  placeholder="Describa la solución implementada..."
                  rows={2}
                  required
                />
              </div>
              <div className="form-group">
                <label>Resultados</label>
                <textarea
                  value={caseForm.results}
                  onChange={(e) =>
                    setCaseForm({ ...caseForm, results: e.target.value })
                  }
                  placeholder="Ej: Reducción del 35% en tiempos de producción"
                  rows={2}
                  required
                />
              </div>
              <div className="form-group">
                <label>Testimonio</label>
                <textarea
                  value={caseForm.testimonial}
                  onChange={(e) =>
                    setCaseForm({ ...caseForm, testimonial: e.target.value })
                  }
                  placeholder="Cita del cliente sobre la experiencia..."
                  rows={2}
                />
              </div>
              <div className="form-group">
                <label>Valor del Proyecto (COP)</label>
                <input
                  type="number"
                  value={caseForm.value}
                  onChange={(e) =>
                    setCaseForm({ ...caseForm, value: e.target.value })
                  }
                  placeholder="150000000"
                  min="0"
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowCaseModal(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Agregar Caso
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketingDashboard;
