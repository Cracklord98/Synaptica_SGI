import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import {
  Card,
  Button,
  Select,
  InputNumber,
  Slider,
  Tooltip,
  Tag,
  Divider,
  Progress,
  notification,
  Collapse,
  Switch,
  Input,
} from "antd";
import {
  Calculator,
  Clock,
  AlertTriangle,
  TrendingUp,
  Users,
  Brain,
  Layers,
  GitBranch,
  Bug,
  MessageSquare,
  BookOpen,
  Zap,
  Shield,
  Target,
  ArrowRight,
  Plus,
  Trash2,
  Download,
  RotateCcw,
  Info,
  ChevronDown,
  Gauge,
  CalendarDays,
  Coffee,
  Lightbulb,
  BarChart3,
} from "lucide-react";
import { createEstimation, getAllEstimations } from "../../../api/estimation.api";
import { getAllProjects } from "../../../api/project.api";
import "./EstimationCalculatorPage.scss";

const { Option } = Select;
const { TextArea } = Input;
const { Panel } = Collapse;

// =====================================================
// CONSTANTES Y CONFIGURACIÓN
// =====================================================

const COMPLEXITY_LEVELS = [
  {
    key: "routine",
    label: "Rutinaria",
    uFactor: 1.3,
    color: "#52c41a",
    icon: "✅",
    description:
      "Ya lo has hecho 10+ veces. CRUD básico, componentes conocidos, patrones repetidos.",
    examples: [
      "CRUD básico",
      "Componente UI con librería conocida",
      "Query SQL simple",
      "Endpoint REST estándar",
    ],
  },
  {
    key: "known_unknowns",
    label: "Conocida con Incógnitas",
    uFactor: 2.0,
    color: "#faad14",
    icon: "⚠️",
    description:
      "Sabes qué hacer, pero hay dependencias externas, código legacy sin tests, o APIs de otros equipos.",
    examples: [
      "Integración con API de terceros documentada",
      "Refactoring de módulo legacy",
      "Feature que toca múltiples servicios",
      "Migración de base de datos con datos existentes",
    ],
  },
  {
    key: "unknown_unknowns",
    label: "Territorio Inexplorado",
    uFactor: 3.5,
    color: "#ff4d4f",
    icon: "🔴",
    description:
      "Tecnología nueva, sin documentación clara, nadie en el equipo lo ha hecho antes. Estás explorando.",
    examples: [
      "Integrar IA/ML sin experiencia previa",
      "Protocolo o SDK sin documentar",
      "Arquitectura completamente nueva",
      "Tecnología bleeding-edge",
    ],
  },
];

const TEAM_EXPERIENCE = [
  { key: "senior", label: "Senior (5+ años)", factor: 1.0, color: "#52c41a" },
  {
    key: "mid",
    label: "Mid-Level (2-5 años)",
    factor: 1.25,
    color: "#faad14",
  },
  { key: "junior", label: "Junior (< 2 años)", factor: 1.6, color: "#ff4d4f" },
  {
    key: "mixed",
    label: "Equipo Mixto",
    factor: 1.3,
    color: "#1890ff",
  },
];

const TECH_DEBT_LEVELS = [
  {
    key: "clean",
    label: "Código limpio",
    factor: 1.0,
    description: "Tests, CI/CD, documentación al día",
  },
  {
    key: "moderate",
    label: "Deuda moderada",
    factor: 1.3,
    description: "Algunos tests, arquitectura razonable",
  },
  {
    key: "heavy",
    label: "Deuda pesada",
    factor: 1.6,
    description: "Sin tests, alto acoplamiento, código spaghetti",
  },
  {
    key: "legacy",
    label: "Sistema legacy crítico",
    factor: 2.0,
    description: "Nadie entiende el código, miedo a tocar",
  },
];

const DEPENDENCY_LEVELS = [
  { key: "none", label: "Sin dependencias", factor: 1.0 },
  { key: "internal", label: "Dependencia interna (otro equipo)", factor: 1.2 },
  { key: "external", label: "Dependencia externa (API terceros)", factor: 1.4 },
  { key: "multiple", label: "Múltiples dependencias", factor: 1.6 },
];

const INITIAL_TASK = {
  name: "",
  idealHours: 8,
  complexity: "routine",
  experience: "senior",
  techDebt: "clean",
  dependencies: "none",
  hasCodeReview: true,
  hasTesting: true,
  hasDocumentation: false,
  meetingsPerDay: 1,
  contextSwitching: false,
  notes: "",
};

// =====================================================
// COMPONENTE PRINCIPAL
// =====================================================

const EstimationCalculatorPage = () => {
  const [tasks, setTasks] = useState([
    { ...INITIAL_TASK, id: Date.now(), name: "Tarea 1" },
  ]);
  const [globalConfig, setGlobalConfig] = useState({
    hoursPerDay: 8,
    sprintDays: 10,
    bufferPercentage: 10,
    includeWeekends: false,
  });
  const [showEducation, setShowEducation] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  // const [recentEstimations, setRecentEstimations] = useState([]); // Removed unused
  const resultsRef = useRef(null);

  const fetchEstimations = useCallback(async () => {
    try {
      const data = await getAllEstimations();
      // setRecentEstimations(data); // Removed unused
    } catch (error) {
      console.error("Error fetching estimations:", error);
    }
  }, []);

  const fetchProjects = useCallback(async () => {
    try {
      const data = await getAllProjects();
      setProjects(data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  }, []);

  useEffect(() => {
    fetchEstimations();
    fetchProjects();
  }, [fetchEstimations, fetchProjects]);

  // ---- Cálculos ----

  const calculateTask = useCallback(
    (task) => {
      const complexity = COMPLEXITY_LEVELS.find(
        (c) => c.key === task.complexity,
      );
      const experience = TEAM_EXPERIENCE.find((e) => e.key === task.experience);
      const techDebt = TECH_DEBT_LEVELS.find((t) => t.key === task.techDebt);
      const dependency = DEPENDENCY_LEVELS.find(
        (d) => d.key === task.dependencies,
      );

      const uFactor = complexity?.uFactor || 1.3;
      const expFactor = experience?.factor || 1.0;
      const debtFactor = techDebt?.factor || 1.0;
      const depFactor = dependency?.factor || 1.0;

      // Overhead por ceremonia de desarrollo
      const codeReviewHours = task.hasCodeReview ? task.idealHours * 0.15 : 0;
      const testingHours = task.hasTesting ? task.idealHours * 0.25 : 0;
      const documentationHours = task.hasDocumentation
        ? task.idealHours * 0.1
        : 0;

      // Overhead por reuniones y context switching
      const effectiveHoursPerDay =
        globalConfig.hoursPerDay - task.meetingsPerDay * 0.75;
      const switchingPenalty = task.contextSwitching ? 1.15 : 1.0;

      // Cálculo del esfuerzo real
      const baseEffort = task.idealHours * uFactor;
      const adjustedEffort =
        baseEffort * expFactor * debtFactor * depFactor * switchingPenalty;
      const totalEffort =
        adjustedEffort + codeReviewHours + testingHours + documentationHours;

      // Convertir a días
      const realDays = totalEffort / Math.max(effectiveHoursPerDay, 1);

      // Buffer global
      const withBuffer = realDays * (1 + globalConfig.bufferPercentage / 100);

      // Días calendario (considerando weekends)
      let calendarDays = withBuffer;
      if (!globalConfig.includeWeekends) {
        calendarDays = Math.ceil(withBuffer / 5) * 7 - 2; // Roughly convert work days to calendar
        calendarDays = Math.max(calendarDays, withBuffer); // Never less than work days
      }

      // Factor combinado para display
      const combinedFactor = (
        uFactor *
        expFactor *
        debtFactor *
        depFactor *
        switchingPenalty
      ).toFixed(2);

      // Nivel de riesgo
      const riskScore = parseFloat(combinedFactor);
      let riskLevel = "low";
      let riskLabel = "Bajo";
      let riskColor = "#52c41a";
      if (riskScore > 4) {
        riskLevel = "critical";
        riskLabel = "Crítico";
        riskColor = "#ff4d4f";
      } else if (riskScore > 2.5) {
        riskLevel = "high";
        riskLabel = "Alto";
        riskColor = "#fa541c";
      } else if (riskScore > 1.5) {
        riskLevel = "medium";
        riskLabel = "Medio";
        riskColor = "#faad14";
      }

      // Confianza de la estimación (inverso del riesgo)
      const confidence = Math.max(
        15,
        Math.min(95, Math.round(100 / riskScore)),
      );

      return {
        idealHours: task.idealHours,
        uFactor,
        combinedFactor,
        codeReviewHours: codeReviewHours.toFixed(1),
        testingHours: testingHours.toFixed(1),
        documentationHours: documentationHours.toFixed(1),
        effectiveHoursPerDay: effectiveHoursPerDay.toFixed(1),
        totalEffort: totalEffort.toFixed(1),
        realDays: realDays.toFixed(1),
        withBuffer: withBuffer.toFixed(1),
        calendarDays: Math.ceil(calendarDays),
        riskLevel,
        riskLabel,
        riskColor,
        confidence,
        // Breakdown
        breakdown: {
          base: task.idealHours,
          uncertainty: (baseEffort - task.idealHours).toFixed(1),
          experience: (baseEffort * expFactor - baseEffort).toFixed(1),
          techDebt: (
            baseEffort * expFactor * debtFactor -
            baseEffort * expFactor
          ).toFixed(1),
          dependencies: (
            baseEffort * expFactor * debtFactor * depFactor -
            baseEffort * expFactor * debtFactor
          ).toFixed(1),
          switching: task.contextSwitching
            ? (
                (adjustedEffort / switchingPenalty) *
                (switchingPenalty - 1)
              ).toFixed(1)
            : "0",
          codeReview: codeReviewHours.toFixed(1),
          testing: testingHours.toFixed(1),
          documentation: documentationHours.toFixed(1),
          buffer: (withBuffer - realDays).toFixed(1),
        },
      };
    },
    [globalConfig],
  );

  const taskResults = useMemo(
    () => tasks.map((t) => ({ ...t, result: calculateTask(t) })),
    [tasks, calculateTask],
  );

  const totals = useMemo(() => {
    const sum = taskResults.reduce(
      (acc, t) => ({
        idealHours: acc.idealHours + t.idealHours,
        totalEffort: acc.totalEffort + parseFloat(t.result.totalEffort),
        realDays: acc.realDays + parseFloat(t.result.realDays),
        withBuffer: acc.withBuffer + parseFloat(t.result.withBuffer),
        calendarDays: acc.calendarDays + t.result.calendarDays,
      }),
      {
        idealHours: 0,
        totalEffort: 0,
        realDays: 0,
        withBuffer: 0,
        calendarDays: 0,
      },
    );
    const avgConfidence =
      taskResults.length > 0
        ? Math.round(
            taskResults.reduce((a, t) => a + t.result.confidence, 0) /
              taskResults.length,
          )
        : 0;
    const maxRisk = taskResults.reduce(
      (max, t) => {
        const order = { low: 0, medium: 1, high: 2, critical: 3 };
        return order[t.result.riskLevel] > order[max.riskLevel]
          ? t.result
          : max;
      },
      { riskLevel: "low", riskLabel: "Bajo", riskColor: "#52c41a" },
    );
    return { ...sum, avgConfidence, maxRisk };
  }, [taskResults]);

  // ---- Acciones ----

  const addTask = () => {
    setTasks((prev) => [
      ...prev,
      { ...INITIAL_TASK, id: Date.now(), name: `Tarea ${prev.length + 1}` },
    ]);
  };

  const removeTask = (id) => {
    if (tasks.length <= 1) return;
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTask = (id, field, value) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: value } : t)),
    );
  };

  const resetAll = () => {
    setTasks([{ ...INITIAL_TASK, id: Date.now(), name: "Tarea 1" }]);
    setGlobalConfig({
      hoursPerDay: 8,
      sprintDays: 10,
      bufferPercentage: 10,
      includeWeekends: false,
    });
  };

  const exportEstimation = () => {
    // Build CSV content
    const headers = [
      "Tarea",
      "Horas Ideales",
      "Complejidad",
      "Factor Combinado",
      "Esfuerzo Total (h)",
      "Días Reales",
      "Días con Buffer",
      "Riesgo",
      "Confianza (%)",
    ];

    const rows = taskResults.map((t) => [
      `"${t.name}"`,
      t.idealHours,
      COMPLEXITY_LEVELS.find((c) => c.key === t.complexity)?.label || "",
      t.result.combinedFactor,
      t.result.totalEffort,
      t.result.realDays,
      t.result.withBuffer,
      t.result.riskLabel,
      t.result.confidence,
    ]);

    // Add summary row
    rows.push([]);
    rows.push(["RESUMEN"]);
    rows.push(["Horas Ideales Total", totals.idealHours]);
    rows.push(["Esfuerzo Total (horas)", totals.totalEffort.toFixed(1)]);
    rows.push(["Días Reales Total", totals.realDays.toFixed(1)]);
    rows.push(["Días con Buffer Total", totals.withBuffer.toFixed(1)]);
    rows.push(["Confianza Promedio", totals.avgConfidence + "%"]);
    rows.push([]);
    rows.push(["Configuración"]);
    rows.push(["Velocidad del equipo", globalConfig.teamVelocity]);
    rows.push(["Horas por día", globalConfig.hoursPerDay]);
    rows.push(["Días del sprint", globalConfig.sprintDays]);
    rows.push(["Buffer (%)", globalConfig.bufferPercentage]);

    const csvContent = [
      headers.join(","),
      ...rows.map((r) => r.join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `estimacion-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    notification.success({
      message: "Estimación exportada",
      description: "El archivo CSV se ha descargado correctamente.",
    });
  };

  const saveToSystem = async () => {
    if (!selectedProjectId) {
      notification.warning({
        message: "Proyecto requerido",
        description: "Por favor seleccione un proyecto antes de guardar.",
      });
      return;
    }

    setIsSaving(true);
    try {
      const selectedProject = projects.find(p => p.id === selectedProjectId);
      const estimationData = {
        projectId: selectedProjectId,
        projectName: selectedProject?.name || tasks[0]?.name || "Estimación Sin Nombre",
        totalIdealHours: totals.idealHours,
        totalAdjustedHours: totals.totalEffort,
        bufferPercentage: globalConfig.bufferPercentage,
        riskLevel: totals.maxRisk.riskLevel,
        confidenceLevel: totals.avgConfidence,
        rawDataJson: JSON.stringify({ tasks, globalConfig, totals, projectId: selectedProjectId })
      };
      
      await createEstimation(estimationData);
      notification.success({
        message: "Estimación guardada",
        description: `Se ha vinculado al proyecto "${selectedProject?.name}" correctamente.`,
      });
      fetchEstimations();
    } catch (error) {
      notification.error({
        message: "Error al guardar",
        description: error.message,
      });
    } finally {
      setIsSaving(false);
    }
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="estimation-calculator">
      {/* HEADER */}
      <header className="estimation-header">
        <div className="estimation-header__content">
          <div className="estimation-header__icon">
            <Calculator size={32} />
          </div>
          <div>
            <h1>Calculadora de Estimación de Tiempos</h1>
            <p>
              Deja de adivinar. Aplica el <strong>U-Factor</strong> y factores
              de riesgo reales para entregar estimaciones profesionales y
              predecibles.
            </p>
          </div>
        </div>
        <div className="estimation-header__actions">
          <Button icon={<RotateCcw size={16} />} onClick={resetAll}>
            Reiniciar
          </Button>
          <Button
            type="primary"
            icon={<Download size={16} />}
            onClick={exportEstimation}
          >
            Exportar CSV
          </Button>
          <Button
            type="primary"
            className="save-system-btn"
            style={{ backgroundColor: "#52c41a", borderColor: "#52c41a" }}
            icon={<Zap size={16} />}
            onClick={saveToSystem}
            loading={isSaving}
          >
            Guardar en Sistema
          </Button>
        </div>
      </header>

      {/* SECCIÓN EDUCATIVA */}
      {showEducation && (
        <Card className="education-card">
          <div className="education-card__header">
            <div className="education-card__title">
              <Lightbulb size={20} />
              <span>¿Por qué tus estimaciones fallan?</span>
            </div>
            <Button
              type="text"
              size="small"
              onClick={() => setShowEducation(false)}
              style={{ color: "var(--text-secondary)" }}
            >
              Ocultar
            </Button>
          </div>
          <p className="education-card__text">
            Cuando estimas, tu cerebro imagina un{" "}
            <strong>escenario perfecto</strong>: sabes la librería, no hay
            reuniones, el código compila a la primera, QA no encuentra nada.{" "}
            <em>Ese mundo no existe.</em> El desarrollo es investigación
            aplicada con obstáculos invisibles.
          </p>
          <div className="ufactor-cards">
            {COMPLEXITY_LEVELS.map((level) => (
              <div
                key={level.key}
                className="ufactor-card"
                style={{ "--accent": level.color }}
              >
                <div className="ufactor-card__header">
                  <span className="ufactor-card__emoji">{level.icon}</span>
                  <Tag color={level.color} className="ufactor-card__tag">
                    ×{level.uFactor}
                  </Tag>
                </div>
                <h4>{level.label}</h4>
                <p>{level.description}</p>
                <div className="ufactor-card__examples">
                  {level.examples.map((ex, i) => (
                    <Tag key={i} className="example-tag">
                      {ex}
                    </Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="education-card__quote">
            <blockquote>
              &ldquo;El negocio prefiere una verdad incómoda hoy a una disculpa
              mañana. Estimar con margen no es pereza, es experiencia.&rdquo;
            </blockquote>
          </div>
        </Card>
      )}

      {/* CONFIGURACIÓN GLOBAL */}
      <Card
        className="global-config-card"
        title={
          <div className="card-title-with-icon">
            <Gauge size={18} />
            <span>Configuración del Proyecto</span>
          </div>
        }
      >
        <div className="global-config-grid">
          <div className="config-field">
            <label>
              <Target size={14} />
              Proyecto vinculado
            </label>
            <Select
              value={selectedProjectId}
              onChange={setSelectedProjectId}
              placeholder="Seleccione un proyecto..."
              style={{ width: "100%" }}
              allowClear
            >
              {projects.map((project) => (
                <Option key={project.id} value={project.id}>
                  {project.name} {project.clientName && `- ${project.clientName}`}
                </Option>
              ))}
            </Select>
            <span className="config-hint">
              Vincule esta estimación a un proyecto específico
            </span>
          </div>
          <div className="config-field">
            <label>
              <Clock size={14} />
              Horas productivas / día
            </label>
            <InputNumber
              min={1}
              max={12}
              value={globalConfig.hoursPerDay}
              onChange={(v) =>
                setGlobalConfig((p) => ({ ...p, hoursPerDay: v || 8 }))
              }
              addonAfter="hrs"
            />
            <span className="config-hint">Excluye almuerzo, pausas, email</span>
          </div>
          <div className="config-field">
            <label>
              <CalendarDays size={14} />
              Días del sprint
            </label>
            <InputNumber
              min={1}
              max={30}
              value={globalConfig.sprintDays}
              onChange={(v) =>
                setGlobalConfig((p) => ({ ...p, sprintDays: v || 10 }))
              }
              addonAfter="días"
            />
          </div>
          <div className="config-field">
            <label>
              <Shield size={14} />
              Buffer global (%)
            </label>
            <Slider
              min={0}
              max={50}
              value={globalConfig.bufferPercentage}
              onChange={(v) =>
                setGlobalConfig((p) => ({ ...p, bufferPercentage: v }))
              }
              marks={{ 0: "0%", 10: "10%", 25: "25%", 50: "50%" }}
              tooltip={{ formatter: (v) => `${v}%` }}
            />
            <span className="config-hint">
              Colchón adicional para imprevistos del proyecto
            </span>
          </div>
          <div className="config-field">
            <label>
              <Coffee size={14} />
              ¿Incluir fines de semana?
            </label>
            <Switch
              checked={globalConfig.includeWeekends}
              onChange={(v) =>
                setGlobalConfig((p) => ({ ...p, includeWeekends: v }))
              }
              checkedChildren="Sí"
              unCheckedChildren="No"
            />
          </div>
        </div>
      </Card>

      {/* TAREAS */}
      <div className="tasks-section">
        <div className="tasks-section__header">
          <h2>
            <Layers size={22} />
            Tareas a Estimar ({tasks.length})
          </h2>
          <Button type="primary" icon={<Plus size={16} />} onClick={addTask}>
            Agregar Tarea
          </Button>
        </div>

        <Collapse
          defaultActiveKey={[tasks[0]?.id?.toString()]}
          expandIcon={({ isActive }) => (
            <ChevronDown
              size={16}
              style={{
                transform: isActive ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s",
              }}
            />
          )}
          className="tasks-collapse"
        >
          {tasks.map((task, index) => {
            const result = taskResults.find((t) => t.id === task.id)?.result;
            return (
              <Panel
                key={task.id.toString()}
                header={
                  <div className="task-panel-header">
                    <span className="task-panel-number">{index + 1}</span>
                    <Input
                      value={task.name}
                      onChange={(e) => {
                        e.stopPropagation();
                        updateTask(task.id, "name", e.target.value);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      placeholder="Nombre de la tarea..."
                      className="task-name-input"
                      bordered={false}
                    />
                    {result && (
                      <div className="task-panel-badges">
                        <Tag color={result.riskColor}>{result.riskLabel}</Tag>
                        <Tag className="days-tag">{result.withBuffer} días</Tag>
                      </div>
                    )}
                    {tasks.length > 1 && (
                      <Button
                        type="text"
                        danger
                        icon={<Trash2 size={14} />}
                        onClick={(e) => {
                          e.stopPropagation();
                          removeTask(task.id);
                        }}
                        className="task-delete-btn"
                      />
                    )}
                  </div>
                }
              >
                <div className="task-form">
                  {/* Fila 1: Estimación ideal + Complejidad */}
                  <div className="task-form__row">
                    <div className="task-form__field">
                      <label>
                        <Clock size={14} />
                        Estimación ideal (horas)
                        <Tooltip title="El tiempo que tomaría en un mundo perfecto, sin interrupciones">
                          <Info size={12} className="info-icon" />
                        </Tooltip>
                      </label>
                      <InputNumber
                        min={0.5}
                        max={1000}
                        step={0.5}
                        value={task.idealHours}
                        onChange={(v) =>
                          updateTask(task.id, "idealHours", v || 1)
                        }
                        addonAfter="hrs"
                        style={{ width: "100%" }}
                      />
                    </div>

                    <div className="task-form__field">
                      <label>
                        <AlertTriangle size={14} />
                        Complejidad (U-Factor)
                        <Tooltip title="El factor de incertidumbre según tu experiencia con esta tarea">
                          <Info size={12} className="info-icon" />
                        </Tooltip>
                      </label>
                      <Select
                        value={task.complexity}
                        onChange={(v) => updateTask(task.id, "complexity", v)}
                        style={{ width: "100%" }}
                      >
                        {COMPLEXITY_LEVELS.map((c) => (
                          <Option key={c.key} value={c.key}>
                            <span className="select-option-content">
                              {c.icon} {c.label}
                              <Tag
                                color={c.color}
                                style={{ marginLeft: 8, fontSize: "0.75rem" }}
                              >
                                ×{c.uFactor}
                              </Tag>
                            </span>
                          </Option>
                        ))}
                      </Select>
                    </div>
                  </div>

                  {/* Fila 2: Experiencia + Deuda técnica */}
                  <div className="task-form__row">
                    <div className="task-form__field">
                      <label>
                        <Users size={14} />
                        Experiencia del equipo
                      </label>
                      <Select
                        value={task.experience}
                        onChange={(v) => updateTask(task.id, "experience", v)}
                        style={{ width: "100%" }}
                      >
                        {TEAM_EXPERIENCE.map((e) => (
                          <Option key={e.key} value={e.key}>
                            {e.label}
                          </Option>
                        ))}
                      </Select>
                    </div>

                    <div className="task-form__field">
                      <label>
                        <Bug size={14} />
                        Deuda técnica del código
                      </label>
                      <Select
                        value={task.techDebt}
                        onChange={(v) => updateTask(task.id, "techDebt", v)}
                        style={{ width: "100%" }}
                      >
                        {TECH_DEBT_LEVELS.map((t) => (
                          <Option key={t.key} value={t.key}>
                            <span>
                              {t.label}
                              <span
                                style={{
                                  color: "var(--text-tertiary)",
                                  fontSize: "0.8em",
                                  marginLeft: 6,
                                }}
                              >
                                — {t.description}
                              </span>
                            </span>
                          </Option>
                        ))}
                      </Select>
                    </div>
                  </div>

                  {/* Fila 3: Dependencias + Reuniones */}
                  <div className="task-form__row">
                    <div className="task-form__field">
                      <label>
                        <GitBranch size={14} />
                        Dependencias externas
                      </label>
                      <Select
                        value={task.dependencies}
                        onChange={(v) => updateTask(task.id, "dependencies", v)}
                        style={{ width: "100%" }}
                      >
                        {DEPENDENCY_LEVELS.map((d) => (
                          <Option key={d.key} value={d.key}>
                            {d.label}
                          </Option>
                        ))}
                      </Select>
                    </div>

                    <div className="task-form__field">
                      <label>
                        <MessageSquare size={14} />
                        Reuniones por día
                        <Tooltip title="Standups, planning, demos, sincronización. Cada reunión roba ~45 min de contexto">
                          <Info size={12} className="info-icon" />
                        </Tooltip>
                      </label>
                      <Slider
                        min={0}
                        max={6}
                        value={task.meetingsPerDay}
                        onChange={(v) =>
                          updateTask(task.id, "meetingsPerDay", v)
                        }
                        marks={{ 0: "0", 2: "2", 4: "4", 6: "6" }}
                      />
                    </div>
                  </div>

                  {/* Fila 4: Switches */}
                  <div className="task-form__switches">
                    <div className="switch-item">
                      <Switch
                        checked={task.hasCodeReview}
                        onChange={(v) =>
                          updateTask(task.id, "hasCodeReview", v)
                        }
                        size="small"
                      />
                      <span>
                        <Brain size={14} /> Code Review (+15%)
                      </span>
                    </div>
                    <div className="switch-item">
                      <Switch
                        checked={task.hasTesting}
                        onChange={(v) => updateTask(task.id, "hasTesting", v)}
                        size="small"
                      />
                      <span>
                        <Shield size={14} /> Testing / QA (+25%)
                      </span>
                    </div>
                    <div className="switch-item">
                      <Switch
                        checked={task.hasDocumentation}
                        onChange={(v) =>
                          updateTask(task.id, "hasDocumentation", v)
                        }
                        size="small"
                      />
                      <span>
                        <BookOpen size={14} /> Documentación (+10%)
                      </span>
                    </div>
                    <div className="switch-item">
                      <Switch
                        checked={task.contextSwitching}
                        onChange={(v) =>
                          updateTask(task.id, "contextSwitching", v)
                        }
                        size="small"
                      />
                      <span>
                        <Zap size={14} /> Context Switching (+15%)
                        <Tooltip title="¿El desarrollador trabaja en múltiples proyectos a la vez?">
                          <Info size={12} className="info-icon" />
                        </Tooltip>
                      </span>
                    </div>
                  </div>

                  {/* Notas */}
                  <div className="task-form__notes">
                    <label>Notas / Supuestos</label>
                    <TextArea
                      value={task.notes}
                      onChange={(e) =>
                        updateTask(task.id, "notes", e.target.value)
                      }
                      placeholder="Ej: Requiere VPN para acceder al ambiente de staging, el DBA debe aprobar los scripts..."
                      rows={2}
                      showCount
                      maxLength={300}
                    />
                  </div>

                  {/* Resultado Individual */}
                  {result && (
                    <div className="task-result">
                      <Divider className="result-divider">
                        <BarChart3 size={14} /> Resultado
                      </Divider>
                      <div className="task-result__grid">
                        <div className="result-metric">
                          <span className="result-metric__label">
                            Estimación Ideal
                          </span>
                          <span className="result-metric__value">
                            {result.idealHours}h
                          </span>
                        </div>
                        <div className="result-metric result-metric--arrow">
                          <ArrowRight size={20} />
                        </div>
                        <div className="result-metric">
                          <span className="result-metric__label">
                            Esfuerzo Real
                          </span>
                          <span className="result-metric__value result-metric__value--highlight">
                            {result.totalEffort}h
                          </span>
                        </div>
                        <div className="result-metric result-metric--arrow">
                          <ArrowRight size={20} />
                        </div>
                        <div className="result-metric">
                          <span className="result-metric__label">
                            Días con Buffer
                          </span>
                          <span className="result-metric__value result-metric__value--gold">
                            {result.withBuffer}
                          </span>
                        </div>
                      </div>

                      <div className="task-result__details">
                        <div className="result-detail">
                          <span>Factor combinado</span>
                          <strong>×{result.combinedFactor}</strong>
                        </div>
                        <div className="result-detail">
                          <span>Hrs productivas/día</span>
                          <strong>{result.effectiveHoursPerDay}h</strong>
                        </div>
                        <div className="result-detail">
                          <span>Riesgo</span>
                          <Tag color={result.riskColor}>{result.riskLabel}</Tag>
                        </div>
                        <div className="result-detail">
                          <span>Confianza</span>
                          <Progress
                            percent={result.confidence}
                            size="small"
                            strokeColor={
                              result.confidence > 60
                                ? "#52c41a"
                                : result.confidence > 35
                                  ? "#faad14"
                                  : "#ff4d4f"
                            }
                            style={{ width: 120 }}
                          />
                        </div>
                      </div>

                      {/* Breakdown visual */}
                      <div className="task-result__breakdown">
                        <h5>Desglose del tiempo (horas)</h5>
                        <div className="breakdown-bars">
                          {[
                            {
                              label: "Base",
                              value: result.breakdown.base,
                              color: "#4096ff",
                            },
                            {
                              label: "Incertidumbre",
                              value: result.breakdown.uncertainty,
                              color: "#faad14",
                            },
                            {
                              label: "Experiencia",
                              value: result.breakdown.experience,
                              color: "#ff7a45",
                            },
                            {
                              label: "Deuda técnica",
                              value: result.breakdown.techDebt,
                              color: "#ff4d4f",
                            },
                            {
                              label: "Dependencias",
                              value: result.breakdown.dependencies,
                              color: "#eb2f96",
                            },
                            {
                              label: "Context Switch",
                              value: result.breakdown.switching,
                              color: "#722ed1",
                            },
                            {
                              label: "Code Review",
                              value: result.breakdown.codeReview,
                              color: "#13c2c2",
                            },
                            {
                              label: "Testing/QA",
                              value: result.breakdown.testing,
                              color: "#52c41a",
                            },
                            {
                              label: "Documentación",
                              value: result.breakdown.documentation,
                              color: "#1890ff",
                            },
                            {
                              label: "Buffer",
                              value: result.breakdown.buffer,
                              color: "#8c8c8c",
                            },
                          ]
                            .filter((b) => parseFloat(b.value) > 0)
                            .map((b) => (
                              <div key={b.label} className="breakdown-bar">
                                <div className="breakdown-bar__label">
                                  <span>{b.label}</span>
                                  <span>{b.value}h</span>
                                </div>
                                <div className="breakdown-bar__track">
                                  <div
                                    className="breakdown-bar__fill"
                                    style={{
                                      width: `${Math.min(100, (parseFloat(b.value) / parseFloat(result.totalEffort)) * 100)}%`,
                                      background: b.color,
                                    }}
                                  />
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </Panel>
            );
          })}
        </Collapse>

        <Button
          type="dashed"
          icon={<Plus size={16} />}
          onClick={addTask}
          className="add-task-bottom-btn"
          block
        >
          Agregar otra tarea
        </Button>
      </div>

      {/* RESUMEN TOTAL */}
      <div ref={resultsRef}>
        {tasks.length > 0 && (
          <Card className="summary-card">
            <div className="summary-card__header">
              <h2>
                <Target size={22} />
                Resumen de Estimación
              </h2>
              <Tag
                color={totals.maxRisk.riskColor}
                className="summary-risk-tag"
              >
                Riesgo máximo: {totals.maxRisk.riskLabel}
              </Tag>
            </div>

            <div className="summary-grid">
              <div className="summary-stat">
                <div
                  className="summary-stat__icon"
                  style={{
                    background: "rgba(64,150,255,0.1)",
                    color: "#4096ff",
                  }}
                >
                  <Clock size={24} />
                </div>
                <div className="summary-stat__content">
                  <span className="summary-stat__label">Estimación Ideal</span>
                  <span className="summary-stat__value">
                    {totals.idealHours}h
                  </span>
                  <span className="summary-stat__sub">
                    Lo que tu cerebro dice
                  </span>
                </div>
              </div>

              <div className="summary-stat">
                <div
                  className="summary-stat__icon"
                  style={{
                    background: "rgba(250,173,20,0.1)",
                    color: "#faad14",
                  }}
                >
                  <TrendingUp size={24} />
                </div>
                <div className="summary-stat__content">
                  <span className="summary-stat__label">Esfuerzo Real</span>
                  <span className="summary-stat__value">
                    {totals.totalEffort.toFixed(1)}h
                  </span>
                  <span className="summary-stat__sub">
                    Con todos los factores aplicados
                  </span>
                </div>
              </div>

              <div className="summary-stat summary-stat--highlight">
                <div
                  className="summary-stat__icon"
                  style={{
                    background: "rgba(241,163,35,0.15)",
                    color: "#f1a323",
                  }}
                >
                  <CalendarDays size={24} />
                </div>
                <div className="summary-stat__content">
                  <span className="summary-stat__label">
                    Lo que debes decir
                  </span>
                  <span className="summary-stat__value summary-stat__value--gold">
                    {totals.withBuffer.toFixed(1)} días
                  </span>
                  <span className="summary-stat__sub">
                    ≈ {Math.ceil(totals.withBuffer / globalConfig.sprintDays)}{" "}
                    sprint
                    {Math.ceil(totals.withBuffer / globalConfig.sprintDays) !==
                    1
                      ? "s"
                      : ""}
                  </span>
                </div>
              </div>

              <div className="summary-stat">
                <div
                  className="summary-stat__icon"
                  style={{
                    background: `rgba(82,196,26,0.1)`,
                    color: "#52c41a",
                  }}
                >
                  <Gauge size={24} />
                </div>
                <div className="summary-stat__content">
                  <span className="summary-stat__label">Confianza</span>
                  <span className="summary-stat__value">
                    {totals.avgConfidence}%
                  </span>
                  <Progress
                    percent={totals.avgConfidence}
                    size="small"
                    showInfo={false}
                    strokeColor={
                      totals.avgConfidence > 60
                        ? "#52c41a"
                        : totals.avgConfidence > 35
                          ? "#faad14"
                          : "#ff4d4f"
                    }
                    style={{ width: "100%" }}
                  />
                </div>
              </div>
            </div>

            <Divider />

            <div className="summary-comparison">
              <h4>Comparación: Lo que piensas vs. La realidad</h4>
              <div className="comparison-bar">
                <div
                  className="comparison-bar__ideal"
                  style={{
                    width: `${Math.min(50, (totals.idealHours / Math.max(totals.totalEffort, 1)) * 50)}%`,
                  }}
                >
                  <span>{totals.idealHours}h ideal</span>
                </div>
                <div className="comparison-bar__real">
                  <span>{totals.totalEffort.toFixed(1)}h real</span>
                </div>
              </div>
              <p className="comparison-insight">
                {totals.totalEffort > totals.idealHours * 2.5 ? (
                  <>
                    <AlertTriangle size={14} /> Tu estimación ideal subestima el
                    esfuerzo real en un{" "}
                    <strong>
                      {Math.round(
                        ((totals.totalEffort - totals.idealHours) /
                          totals.idealHours) *
                          100,
                      )}
                      %
                    </strong>
                    . Comunica esto al negocio con datos, no con disculpas.
                  </>
                ) : totals.totalEffort > totals.idealHours * 1.5 ? (
                  <>
                    <Info size={14} /> Hay un diferencial del{" "}
                    <strong>
                      {Math.round(
                        ((totals.totalEffort - totals.idealHours) /
                          totals.idealHours) *
                          100,
                      )}
                      %
                    </strong>{" "}
                    entre tu estimación ideal y la real. Esto es normal y
                    esperado para este nivel de complejidad.
                  </>
                ) : (
                  <>
                    <Zap size={14} /> La diferencia es del{" "}
                    <strong>
                      {Math.round(
                        ((totals.totalEffort - totals.idealHours) /
                          totals.idealHours) *
                          100,
                      )}
                      %
                    </strong>
                    . Tareas rutinarias con equipo experimentado. Buen
                    escenario.
                  </>
                )}
              </p>
            </div>
          </Card>
        )}
      </div>

      {/* TIPS */}
      <Card className="tips-card">
        <h3>
          <Lightbulb size={18} />
          Tips para comunicar tu estimación
        </h3>
        <div className="tips-grid">
          <div className="tip-item">
            <div className="tip-item__number">1</div>
            <div>
              <strong>Nunca des un número, da un rango</strong>
              <p>
                &ldquo;Esto tomará entre {totals.realDays.toFixed(0)} y{" "}
                {totals.withBuffer.toFixed(0)} días dependiendo de X, Y,
                Z.&rdquo;
              </p>
            </div>
          </div>
          <div className="tip-item">
            <div className="tip-item__number">2</div>
            <div>
              <strong>Documenta los supuestos</strong>
              <p>
                Si la API de pagos no está lista, la estimación sube a X. Si el
                DBA tarda más de 2 días, sube a Y.
              </p>
            </div>
          </div>
          <div className="tip-item">
            <div className="tip-item__number">3</div>
            <div>
              <strong>Incluye las actividades &ldquo;invisibles&rdquo;</strong>
              <p>
                Code review, testing, deploy, reuniones, debugging. El código es
                solo el 40-60% del trabajo real.
              </p>
            </div>
          </div>
          <div className="tip-item">
            <div className="tip-item__number">4</div>
            <div>
              <strong>Sé predecible, no rápido</strong>
              <p>
                La confianza del equipo no se gana siendo el más veloz, se gana
                entregando cuando dijiste que entregarías.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EstimationCalculatorPage;
