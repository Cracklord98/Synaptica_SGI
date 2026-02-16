import { useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../hooks/useAuth";
import ChangePasswordModal from "../../../modals/ChangePasswordModal/ChangePasswordModal";
import "./ExtraHoursMenu.scss";
import {
  Plus,
  Settings,
  BarChart3,
  FileText,
  Users,
  Shield,
  Calendar,
  FolderKanban,
  DollarSign,
  TrendingUp,
  Briefcase,
  Sparkles,
  Clock,
  CheckCircle,
  ArrowRight,
  GripVertical,
  LayoutGrid,
  Zap,
  Database,
  Award,
  Target,
  Lock,
  LockOpen,
  Calculator,
  BrainCircuit,
  LineChart,
  Cloud,
} from "lucide-react";

const ExtraHoursMenu = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);
  const [menuOrder, setMenuOrder] = useState(null);

  const closeModal = () => setIsModalOpen(false);

  // Definir todos los módulos disponibles con sus roles permitidos
  const allModules = [
    {
      id: "register",
      title: "Registrar Horas Extra",
      subtitle: "Registro de tiempo adicional",
      icon: Plus,
      path: "/add",
      color: "gold",
      category: "Gestión de Tiempo",
      allowedRoles: ["empleado", "manager", "superusuario"],
    },
    {
      id: "activities",
      title: "Tracking de Actividades",
      subtitle: "Gestiona actividades",
      icon: Calendar,
      path: "/activity-tracking",
      color: "copper",
      category: "Productividad",
      allowedRoles: ["empleado", "manager", "superusuario"],
    },
    {
      id: "compensaciones",
      title: "Compensaciones",
      subtitle: "Gestión y solicitudes",
      icon: FileText,
      path: "/compensaciones",
      color: "slate",
      category: "Beneficios",
      allowedRoles: ["empleado", "manager", "superusuario"],
    },
    {
      id: "reports",
      title: "Informes",
      subtitle: "Consulta y análisis",
      icon: BarChart3,
      path: "/reports",
      color: "slate",
      category: "Reportes",
      allowedRoles: ["empleado", "manager", "superusuario"],
    },
    {
      id: "management",
      title: "Gestión Horas Extra",
      subtitle: "Aprobar y gestionar",
      icon: Clock,
      path: "/ManagementExtraHour",
      color: "copper",
      category: "Gestión de Tiempo",
      allowedRoles: ["manager", "superusuario"],
    },
    {
      id: "projects",
      title: "Proyectos",
      subtitle: "Administración de proyectos",
      icon: FolderKanban,
      path: "/projects",
      color: "teal",
      category: "Gestión",
      allowedRoles: ["manager", "superusuario"],
    },
    {
      id: "estimation",
      title: "Estimación de Tiempos",
      subtitle: "Calculadora U-Factor",
      icon: Calculator,
      path: "/estimation-calculator",
      color: "gold",
      category: "Gestión",
      allowedRoles: ["empleado", "manager", "superusuario"],
    },
    {
      id: "autorizacion",
      title: "Autorizar Ingreso",
      subtitle: "Día de descanso",
      icon: Shield,
      path: "/autorizacion-ingreso",
      color: "cyan",
      category: "Seguridad",
      allowedRoles: ["manager", "superusuario"],
    },

    {
      id: "payroll",
      title: "Nómina",
      subtitle: "Gestión de pagos",
      icon: DollarSign,
      path: "/payroll",
      color: "green",
      category: "Finanzas",
      allowedRoles: ["manager", "superusuario"],
    },
    {
      id: "marketing",
      title: "Marketing",
      subtitle: "Prospectos y canales",
      icon: TrendingUp,
      path: "/marketing",
      color: "pink",
      category: "Comercial",
      allowedRoles: ["superusuario"],
    },
    {
      id: "human-resources",
      title: "Recursos Humanos",
      subtitle: "Gestión de talento",
      icon: Briefcase,
      path: "/human-resources",
      color: "slate",
      category: "RRHH",
      allowedRoles: ["superusuario"],
    },
    {
      id: "settings",
      title: "Configuración",
      subtitle: "Sistema y usuarios",
      icon: Settings,
      path: "/settings",
      color: "slate",
      category: "Administración",
      allowedRoles: ["superusuario"],
    },
  ];

  // Verificar si el usuario tiene acceso a un módulo
  const hasAccess = (item) => {
    const userRole = auth?.role?.toLowerCase()?.replace(/[[\]]/g, "");
    return item.allowedRoles.some((role) => role.toLowerCase() === userRole);
  };

  // Obtener módulos ordenados: primero los accesibles, luego los bloqueados
  const sortedModules = useMemo(() => {
    const accessible = allModules.filter((item) => hasAccess(item));
    const blocked = allModules.filter((item) => !hasAccess(item));
    return [...accessible, ...blocked];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth?.role]);

  const currentMenuItems = menuOrder || sortedModules;

  const features = [
    {
      icon: Clock,
      title: "Gestión de Horas",
      description: "Registro y aprobación de tiempo extra y recargos",
    },
    {
      icon: FolderKanban,
      title: "Proyectos",
      description: "Seguimiento y asignación de recursos por proyecto",
    },
    {
      icon: Users,
      title: "Nómina y RH",
      description: "Gestión integral de talento humano y pagos",
    },
    {
      icon: BarChart3,
      title: "Business Intelligence",
      description: "Visualización de datos para toma de decisiones",
    },
  ];

  // Drag and Drop handlers
  const handleDragStart = useCallback((e, index) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = "move";
    e.target.classList.add("dragging");
  }, []);

  const handleDragEnd = useCallback((e) => {
    setDraggedItem(null);
    e.target.classList.remove("dragging");
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  const handleDrop = useCallback(
    (e, dropIndex) => {
      e.preventDefault();
      if (draggedItem === null || draggedItem === dropIndex) return;

      const items = [...currentMenuItems];
      const [draggedItemContent] = items.splice(draggedItem, 1);
      items.splice(dropIndex, 0, draggedItemContent);
      setMenuOrder(items);
    },
    [draggedItem, currentMenuItems],
  );

  const getRoleDisplayName = (role) => {
    const roles = {
      superusuario: "Administrador",
      manager: "Supervisor",
      empleado: "Empleado",
    };
    return roles[role] || role;
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Buenos días";
    if (hour < 18) return "Buenas tardes";
    return "Buenas noches";
  };

  return (
    <div className="app-menu-container">
      {/* Hero/Intro Section */}
      <section className="intro-section">
        <div className="intro-content">
          <div className="intro-badge">
            <Sparkles size={14} />
            <span>Sistema de Gestión Integral</span>
          </div>
          <h1 className="intro-title">
            {getGreeting()},{" "}
            <span className="user-name">{auth?.fullName || "Usuario"}</span>
          </h1>
          <p className="intro-subtitle">
            Bienvenido a <strong>Synaptica SGI</strong> — tu plataforma
            centralizada para la gestión eficiente de recursos, tiempo y
            productividad empresarial.
          </p>
          <div className="intro-role">
            <Lock size={14} />
            <span>
              Acceso: <strong>{getRoleDisplayName(auth?.role)}</strong>
            </span>
          </div>
        </div>
        <div className="intro-stats">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <feature.icon size={20} />
              </div>
              <div className="feature-info">
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions / Menu Section */}
      <section className="menu-section">
        <div className="section-header">
          <div className="section-title-group">
            <LayoutGrid size={20} />
            <h2>Acceso Rápido</h2>
          </div>
          <p className="section-hint">
            <GripVertical size={14} />
            Arrastra para reorganizar tus accesos
          </p>
        </div>

        <div className="menu-grid">
          {currentMenuItems.map((item, index) => {
            const IconComponent = item.icon;
            const canAccess = hasAccess(item);
            return (
              <div
                key={item.id}
                className={`menu-card ${item.color} ${!canAccess ? "locked" : ""}`}
                draggable={canAccess}
                onDragStart={(e) => canAccess && handleDragStart(e, index)}
                onDragEnd={handleDragEnd}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
                onClick={() => canAccess && navigate(item.path)}
                title={
                  !canAccess
                    ? `Requiere rol: ${item.allowedRoles.join(", ")}`
                    : ""
                }
              >
                <div className="card-drag-handle">
                  {canAccess ? <GripVertical size={14} /> : null}
                </div>
                <div className="card-category">{item.category}</div>
                <div className="card-lock-indicator">
                  {canAccess ? (
                    <LockOpen size={14} className="lock-open" />
                  ) : (
                    <Lock size={14} className="lock-closed" />
                  )}
                </div>
                <div className="card-icon">
                  <IconComponent size={22} />
                </div>
                <div className="card-info">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
                <div className="card-action">
                  {canAccess ? <ArrowRight size={16} /> : <Lock size={16} />}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* What Can You Do Section */}
      <section className="capabilities-section">
        <h2>¿Qué puedes hacer con Synaptica SGI?</h2>
        <div className="capabilities-grid">
          <div className="capability-card">
            <div className="capability-icon">
              <Clock size={24} />
            </div>
            <h3>Gestión de Tiempos</h3>
            <p>
              Control total sobre horas extras, recargos nocturnos y dominicales con cálculo automático según normativa.
            </p>
            <ul>
              <li>
                <CheckCircle size={14} /> Aprobación multinivel
              </li>
              <li>
                <CheckCircle size={14} /> Integración con nómina
              </li>
              <li>
                <CheckCircle size={14} /> Reportes exportables
              </li>
            </ul>
          </div>
          <div className="capability-card">
            <div className="capability-icon">
              <FolderKanban size={24} />
            </div>
            <h3>Gestión de Proyectos</h3>
            <p>
              Asigna recursos, monitorea el progreso y evalúa la rentabilidad de cada proyecto en tiempo real.
            </p>
            <ul>
              <li>
                <CheckCircle size={14} /> Tracking de actividades
              </li>
              <li>
                <CheckCircle size={14} /> Presupuesto vs Ejecutado
              </li>
              <li>
                <CheckCircle size={14} /> Estimación de tiempos
              </li>
            </ul>
          </div>
          <div className="capability-card">
            <div className="capability-icon">
              <Shield size={24} />
            </div>
            <h3>Seguridad y Accesos</h3>
            <p>
              Gestiona permisos, autorizaciones de ingreso y roles de usuario con los más altos estándares de seguridad.
            </p>
            <ul>
              <li>
                <CheckCircle size={14} /> Control de asistencia
              </li>
              <li>
                <CheckCircle size={14} /> Auditoría de acciones
              </li>
              <li>
                <CheckCircle size={14} /> Gestión de usuarios
              </li>
            </ul>
          </div>
          <div className="capability-card">
            <div className="capability-icon">
              <BarChart3 size={24} />
            </div>
            <h3>Business Intelligence</h3>
            <p>
              Transforma los datos operativos en información estratégica para la toma de decisiones gerenciales.
            </p>
            <ul>
              <li>
                <CheckCircle size={14} /> KPIs en tiempo real
              </li>
              <li>
                <CheckCircle size={14} /> Dashboards interactivos
              </li>
              <li>
                <CheckCircle size={14} /> Análisis predictivo
              </li>
            </ul>
          </div>
        </div>
      </section>

      {isModalOpen && <ChangePasswordModal onClose={closeModal} />}
    </div>
  );
};

export default ExtraHoursMenu;
