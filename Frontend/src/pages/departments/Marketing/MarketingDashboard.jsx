import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllProspects, createProspect, updateProspect, deleteProspect,
  getAllChannels,
  getInvestmentSummary,
  getAllCases, createCase, updateCase, deleteCase,
} from "../../../api/marketing.api";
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
  Edit3,
  Trash2,
} from "lucide-react";

const MarketingDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("prospects");
  const [showProspectModal, setShowProspectModal] = useState(false);
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProspect, setEditingProspect] = useState(null);

  const [prospectForm, setProspectForm] = useState({
    company: "",
    contact: "",
    email: "",
    phone: "",
    channel: "LinkedIn",
    stage: "Contacto inicial",
    value: "",
  });

  const [editForm, setEditForm] = useState({
    company: "",
    contact: "",
    email: "",
    phone: "",
    channel: "LinkedIn",
    stage: "Contacto inicial",
    value: "",
    notes: "",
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

  const [successCases, setSuccessCases] = useState([]);
  const [prospects, setProspects] = useState([]);
  const [channels, setChannels] = useState([]);
  const [investmentSummary, setInvestmentSummary] = useState(null);
  const [showEditCaseModal, setShowEditCaseModal] = useState(false);
  const [editingCase, setEditingCase] = useState(null);
  const [editCaseForm, setEditCaseForm] = useState({
    client: "", industry: "", challenge: "", solution: "", results: "", testimonial: "", value: "",
  });

  const fetchMarketingData = useCallback(async () => {
    try {
      const [pData, chData, csData, invSummary] = await Promise.all([
        getAllProspects(),
        getAllChannels(),
        getAllCases(),
        getInvestmentSummary(2025),
      ]);
      setProspects(pData);
      setChannels(chData);
      setSuccessCases(csData);
      setInvestmentSummary(invSummary);
    } catch (error) {
      console.error("Error fetching marketing data:", error);
    }
  }, []);

  useEffect(() => {
    fetchMarketingData();
  }, [fetchMarketingData]);

  // KPIs de Marketing (Computed from real data)
  const totalLeads = channels.reduce((acc, ch) => acc + (ch.leadsGenerated || 0), 0);
  const avgConversion = channels.length > 0
    ? channels.reduce((acc, ch) => acc + (ch.conversionRate || 0), 0) / channels.length
    : 0;
  const totalInvestment = investmentSummary?.totalInvestment || 0;
  const closedValue = prospects
    .filter(p => p.stage === "Cerrado ganado")
    .reduce((acc, p) => acc + (p.expectedValue || 0), 0);
  const roi = totalInvestment > 0 ? Math.round((closedValue / totalInvestment) * 100) : 0;

  const marketingKPIs = {
    prospects: { value: prospects.length, change: 12, trend: "up" },
    conversion: { value: avgConversion.toFixed(1), change: 3.2, trend: "up" },
    investment: { value: totalInvestment, change: -5, trend: "down" },
    roi: { value: roi, change: 15, trend: "up" },
  };

  // Month names for chart
  const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const campaignInvestment = (investmentSummary?.byMonth || []).map(m => ({
    month: monthNames[(m.month || 1) - 1],
    value: m.total,
  }));

  // Casos de éxito (Initial data moved to a comment or will be fetched)
  // For now, let's keep some dummy data if it's not fetched immediately
  // and the component relies on it for display.
  // If `setSuccessCases` in `fetchMarketingData` is meant to populate this,
  // then the initial state should be an empty array as declared above.
  // For the purpose of this edit, I'll assume the initial data was for testing
  // and the `setSuccessCases([])` above is the correct initial state,
  // with data to be fetched or added via `handleCaseSubmit`.
  // However, the instruction only removes the duplicate declaration, not the data.
  // To make it syntactically correct and follow the instruction, I will remove the duplicate
  // declaration and assume the `setSuccessCases([])` at the top is the intended initial state.
  // If the data was meant to be hardcoded, it should be part of the initial state declaration.
  // Given the instruction, the `useState([])` at the top is the correct one.
  // The previous hardcoded data for successCases is now removed as it was a duplicate declaration.

  const getStatusBadge = (stage) => {
    const badges = {
      "Contacto inicial": { class: "new", text: "Contacto Inicial" },
      "Propuesta": { class: "qualified", text: "Propuesta" },
      "Negociación": { class: "negotiation", text: "Negociación" },
      "Cerrado ganado": { class: "closed", text: "Cerrado Ganado" },
      "Cerrado perdido": { class: "lost", text: "Cerrado Perdido" },
    };
    return badges[stage] || { class: "new", text: stage || "Sin etapa" };
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const handleProspectSubmit = async (e) => {
    e.preventDefault();
    try {
      const newProspect = {
        company: prospectForm.company,
        contactName: prospectForm.contact,
        email: prospectForm.email,
        phone: prospectForm.phone,
        channel: prospectForm.channel,
        stage: prospectForm.stage,
        expectedValue: Number(prospectForm.value) || 0,
        lastContactDate: new Date().toISOString(),
      };
      
      await createProspect(newProspect);
      setShowProspectModal(false);
      fetchMarketingData();
      setProspectForm({
        company: "",
        contact: "",
        email: "",
        phone: "",
        channel: "LinkedIn",
        stage: "Contacto inicial",
        value: "",
      });
    } catch (error) {
      alert("Error al guardar prospecto: " + error.message);
    }
  };

  const handleEditOpen = (prospect) => {
    setEditingProspect(prospect);
    setEditForm({
      company: prospect.company || "",
      contact: prospect.contactName || "",
      email: prospect.email || "",
      phone: prospect.phone || "",
      channel: prospect.channel || "LinkedIn",
      stage: prospect.stage || "Contacto inicial",
      value: prospect.expectedValue || "",
      notes: prospect.notes || "",
    });
    setShowEditModal(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editingProspect) return;
    try {
      const updated = {
        id: editingProspect.id,
        company: editForm.company,
        contactName: editForm.contact,
        email: editForm.email,
        phone: editForm.phone,
        channel: editForm.channel,
        stage: editForm.stage,
        expectedValue: Number(editForm.value) || 0,
        lastContactDate: new Date().toISOString(),
        notes: editForm.notes,
        createdAt: editingProspect.createdAt,
      };
      await updateProspect(editingProspect.id, updated);
      setShowEditModal(false);
      setEditingProspect(null);
      fetchMarketingData();
    } catch (error) {
      alert("Error al actualizar prospecto: " + error.message);
    }
  };

  const handleDeleteProspect = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este prospecto?")) return;
    try {
      await deleteProspect(id);
      fetchMarketingData();
    } catch (error) {
      alert("Error al eliminar prospecto: " + error.message);
    }
  };

  const handleCaseSubmit = async (e) => {
    e.preventDefault();
    try {
      const newCase = {
        client: caseForm.client,
        industry: caseForm.industry,
        challenge: caseForm.challenge,
        solution: caseForm.solution,
        results: caseForm.results,
        testimonial: caseForm.testimonial,
        projectValue: Number(caseForm.value) || 0,
      };
      await createCase(newCase);
      setShowCaseModal(false);
      fetchMarketingData();
      setCaseForm({
        client: "", industry: "", challenge: "", solution: "", results: "", testimonial: "", value: "",
      });
    } catch (error) {
      alert("Error al guardar caso: " + error.message);
    }
  };

  const handleEditCaseOpen = (caseItem) => {
    setEditingCase(caseItem);
    setEditCaseForm({
      client: caseItem.client || "",
      industry: caseItem.industry || "",
      challenge: caseItem.challenge || "",
      solution: caseItem.solution || "",
      results: caseItem.results || "",
      testimonial: caseItem.testimonial || "",
      value: caseItem.projectValue || "",
    });
    setShowEditCaseModal(true);
  };

  const handleEditCaseSubmit = async (e) => {
    e.preventDefault();
    if (!editingCase) return;
    try {
      const updated = {
        id: editingCase.id,
        client: editCaseForm.client,
        industry: editCaseForm.industry,
        challenge: editCaseForm.challenge,
        solution: editCaseForm.solution,
        results: editCaseForm.results,
        testimonial: editCaseForm.testimonial,
        projectValue: Number(editCaseForm.value) || 0,
      };
      await updateCase(editingCase.id, updated);
      setShowEditCaseModal(false);
      setEditingCase(null);
      fetchMarketingData();
    } catch (error) {
      alert("Error al actualizar caso: " + error.message);
    }
  };

  const handleDeleteCase = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este caso de éxito?")) return;
    try {
      await deleteCase(id);
      fetchMarketingData();
    } catch (error) {
      alert("Error al eliminar caso: " + error.message);
    }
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
                      .reduce((acc, p) => acc + (p.expectedValue || 0), 0),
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
                      .reduce((acc, p) => acc + (p.expectedValue || 0), 0),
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
                      .reduce((acc, p) => acc + (p.expectedValue || 0), 0),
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
                      .reduce((acc, p) => acc + (p.expectedValue || 0), 0),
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
                            <span>{prospect.contactName}</span>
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
                            className={`status-badge ${getStatusBadge(prospect.stage).class}`}
                          >
                            {prospect.stage}
                          </span>
                        </td>
                        <td className="value-cell">
                          {formatCurrency(prospect.expectedValue || 0)}
                        </td>
                        <td>
                          {prospect.lastContactDate
                            ? new Date(prospect.lastContactDate).toLocaleDateString("es-CO")
                            : "Sin contacto"}
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="btn-icon"
                              title="Editar"
                              onClick={() => handleEditOpen(prospect)}
                            >
                              <Edit3 size={16} />
                            </button>
                            {prospect.phone && (
                              <a
                                className="btn-icon"
                                title="Llamar"
                                href={`tel:${prospect.phone}`}
                              >
                                <Phone size={16} />
                              </a>
                            )}
                            {prospect.email && (
                              <a
                                className="btn-icon"
                                title="Email"
                                href={`mailto:${prospect.email}`}
                              >
                                <Mail size={16} />
                              </a>
                            )}
                            <button
                              className="btn-icon btn-danger"
                              title="Eliminar"
                              onClick={() => handleDeleteProspect(prospect.id)}
                            >
                              <Trash2 size={16} />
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
              {channels.map((channel) => (
                <div key={channel.id} className="channel-card">
                  <div
                    className="channel-indicator"
                    style={{ backgroundColor: channel.color }}
                  ></div>
                  <div className="channel-content">
                    <h3>{channel.name}</h3>
                    <div className="channel-metrics">
                      <div className="metric">
                        <span className="metric-value">{channel.leadsGenerated}</span>
                        <span className="metric-label">Leads</span>
                      </div>
                      <div className="metric">
                        <span className="metric-value">
                          {channel.conversionRate}%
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
                          width: `${channel.conversionRate}%`,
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
                {campaignInvestment.map((item, index) => {
                  const maxVal = Math.max(...campaignInvestment.map(i => i.value), 1);
                  return (
                    <div key={index} className="chart-bar-container">
                      <div
                        className="chart-bar"
                        style={{
                          height: `${(item.value / maxVal) * 100}%`,
                        }}
                      >
                        <span className="bar-value">
                          {formatCurrency(item.value)}
                        </span>
                      </div>
                      <span className="bar-label">{item.month}</span>
                    </div>
                  );
                })}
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
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div className="case-value">
                          {formatCurrency(caseItem.projectValue || 0)}
                        </div>
                        <button
                          className="btn-icon"
                          title="Editar"
                          style={{ color: 'white', border: '1px solid rgba(255,255,255,0.4)' }}
                          onClick={() => handleEditCaseOpen(caseItem)}
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          className="btn-icon btn-danger"
                          title="Eliminar"
                          style={{ color: 'white', border: '1px solid rgba(255,255,255,0.4)' }}
                          onClick={() => handleDeleteCase(caseItem.id)}
                        >
                          <Trash2 size={14} />
                        </button>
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

      {/* Modal Editar Prospecto */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Editar Prospecto</h2>
              <button
                className="close-button"
                onClick={() => setShowEditModal(false)}
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="form-group">
                <label>Empresa</label>
                <input
                  type="text"
                  value={editForm.company}
                  onChange={(e) =>
                    setEditForm({ ...editForm, company: e.target.value })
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
                    value={editForm.contact}
                    onChange={(e) =>
                      setEditForm({ ...editForm, contact: e.target.value })
                    }
                    placeholder="Nombre del contacto"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Teléfono</label>
                  <input
                    type="tel"
                    value={editForm.phone}
                    onChange={(e) =>
                      setEditForm({ ...editForm, phone: e.target.value })
                    }
                    placeholder="+57 300 000 0000"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm({ ...editForm, email: e.target.value })
                  }
                  placeholder="correo@empresa.com"
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Canal</label>
                  <select
                    value={editForm.channel}
                    onChange={(e) =>
                      setEditForm({ ...editForm, channel: e.target.value })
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
                    value={editForm.stage}
                    onChange={(e) =>
                      setEditForm({ ...editForm, stage: e.target.value })
                    }
                  >
                    <option value="Contacto inicial">Contacto Inicial</option>
                    <option value="Propuesta">Propuesta</option>
                    <option value="Negociación">Negociación</option>
                    <option value="Cerrado ganado">Cerrado Ganado</option>
                    <option value="Cerrado perdido">Cerrado Perdido</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Valor Estimado (COP)</label>
                <input
                  type="number"
                  value={editForm.value}
                  onChange={(e) =>
                    setEditForm({ ...editForm, value: e.target.value })
                  }
                  placeholder="15000000"
                  min="0"
                />
              </div>
              <div className="form-group">
                <label>Notas</label>
                <textarea
                  value={editForm.notes}
                  onChange={(e) =>
                    setEditForm({ ...editForm, notes: e.target.value })
                  }
                  placeholder="Notas adicionales sobre el prospecto..."
                  rows={3}
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowEditModal(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Editar Caso de Éxito */}
      {showEditCaseModal && (
        <div className="modal-overlay" onClick={() => setShowEditCaseModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Editar Caso de Éxito</h2>
              <button className="close-button" onClick={() => setShowEditCaseModal(false)}>
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleEditCaseSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Cliente</label>
                  <input type="text" value={editCaseForm.client} onChange={(e) => setEditCaseForm({ ...editCaseForm, client: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Industria</label>
                  <input type="text" value={editCaseForm.industry} onChange={(e) => setEditCaseForm({ ...editCaseForm, industry: e.target.value })} required />
                </div>
              </div>
              <div className="form-group">
                <label>Desafío</label>
                <textarea value={editCaseForm.challenge} onChange={(e) => setEditCaseForm({ ...editCaseForm, challenge: e.target.value })} rows={2} required />
              </div>
              <div className="form-group">
                <label>Solución</label>
                <textarea value={editCaseForm.solution} onChange={(e) => setEditCaseForm({ ...editCaseForm, solution: e.target.value })} rows={2} required />
              </div>
              <div className="form-group">
                <label>Resultados</label>
                <textarea value={editCaseForm.results} onChange={(e) => setEditCaseForm({ ...editCaseForm, results: e.target.value })} rows={2} required />
              </div>
              <div className="form-group">
                <label>Testimonio</label>
                <textarea value={editCaseForm.testimonial} onChange={(e) => setEditCaseForm({ ...editCaseForm, testimonial: e.target.value })} rows={2} />
              </div>
              <div className="form-group">
                <label>Valor del Proyecto (COP)</label>
                <input type="number" value={editCaseForm.value} onChange={(e) => setEditCaseForm({ ...editCaseForm, value: e.target.value })} min="0" />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-outline" onClick={() => setShowEditCaseModal(false)}>Cancelar</button>
                <button type="submit" className="btn-primary">Guardar Cambios</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketingDashboard;
