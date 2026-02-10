import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";
import {
  Target,
  TrendingUp,
  Shield,
  Database,
  BarChart3,
  Cloud,
  ArrowRight,
  CheckCircle,
  Building2,
  Zap,
  Users,
  Play,
  Clock,
  Award,
  Sparkles,
  ChevronDown,
  Star,
  Rocket,
} from "lucide-react";
import "./HomePage.scss";

const HomePage = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();

  const solutions = [
    {
      icon: Clock,
      title: "Gestión de Tiempo",
      description: "Control preciso de horas trabajadas y compensaciones",
      color: "gold",
    },
    {
      icon: BarChart3,
      title: "Analítica Avanzada",
      description: "Dashboards interactivos y reportes en tiempo real",
      color: "dark",
    },
    {
      icon: Shield,
      title: "Seguridad Empresarial",
      description: "Datos protegidos con los más altos estándares",
      color: "copper",
    },
    {
      icon: Zap,
      title: "Automatización",
      description: "Flujos de trabajo optimizados y eficientes",
      color: "dark",
    },
  ];

  const stats = [
    { value: "99.9%", label: "Disponibilidad garantizada", icon: Shield },
    { value: "+500", label: "Usuarios activos", icon: Users },
    { value: "24/7", label: "Soporte técnico", icon: Clock },
    { value: "100%", label: "Cumplimiento legal", icon: Award },
  ];

  const features = [
    {
      icon: Sparkles,
      title: "Interfaz Intuitiva",
      description:
        "Diseño moderno y fácil de usar para todos los niveles de usuarios.",
    },
    {
      icon: Rocket,
      title: "Implementación Rápida",
      description:
        "Puesta en marcha en días, no meses, con capacitación incluida.",
    },
    {
      icon: Star,
      title: "Soporte Premium",
      description:
        "Equipo dedicado para resolver cualquier inquietud de forma inmediata.",
    },
  ];

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight - 100,
      behavior: "smooth",
    });
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Buenos días";
    if (hour < 18) return "Buenas tardes";
    return "Buenas noches";
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-gradient"></div>
          <div className="hero-pattern"></div>
          <div className="hero-glow glow-1"></div>
          <div className="hero-glow glow-2"></div>
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Sistema de Gestión Integral</span>
          </div>

          <h1 className="hero-title">
            Gestiona tu equipo con
            <span className="gradient-text"> inteligencia</span>
          </h1>

          <p className="hero-subtitle">
            Synaptica SGI centraliza la gestión de horas extra, autorizaciones,
            compensaciones y proyectos en una plataforma unificada, segura y
            fácil de usar.
          </p>

          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() => navigate("/app-menu")}
            >
              <Play size={20} />
              Comenzar ahora
            </button>
            <button className="btn-secondary" onClick={scrollToContent}>
              Conoce más
              <ChevronDown size={20} />
            </button>
          </div>

          <div className="hero-trust">
            <span>Plataforma de confianza para</span>
            <div className="trust-logos">
              <div className="trust-item">
                <Building2 size={20} />
                <span>Empresas</span>
              </div>
              <div className="trust-item">
                <Users size={20} />
                <span>+500 usuarios</span>
              </div>
              <div className="trust-item">
                <Shield size={20} />
                <span>100% Seguro</span>
              </div>
            </div>
          </div>
        </div>

        <button className="scroll-indicator" onClick={scrollToContent}>
          <ChevronDown size={24} />
        </button>
      </section>

      {/* Quick Access Cards - New Section */}
      {auth && (
        <section className="quick-access-section">
          <div className="container">
            <div className="quick-intro">
              <div className="intro-badge">
                <Sparkles size={14} />
                <span>Sistema de Gestión Integral</span>
              </div>
              <h2>
                {getGreeting()},{" "}
                <span className="user-email">
                  {auth.uniqueName || "Usuario"}
                </span>
              </h2>
              <p>
                Bienvenido a <strong>Synaptica SGI</strong> — tu plataforma
                centralizada para la gestión eficiente de recursos, tiempo y
                productividad empresarial.
              </p>
              <div className="access-badge">
                <Shield size={14} />
                <span>
                  Acceso:{" "}
                  {auth.role === "superusuario"
                    ? "Administrador"
                    : auth.role === "manager"
                      ? "Supervisor"
                      : "Empleado"}
                </span>
              </div>
            </div>
            <div className="quick-grid">
              {solutions.map((solution, index) => (
                <div key={index} className={`quick-card ${solution.color}`}>
                  <div className="card-icon">
                    <solution.icon size={24} />
                  </div>
                  <div className="card-content">
                    <h3>{solution.title}</h3>
                    <p>{solution.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">
                  <stat.icon size={24} />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="features-content">
              <span className="section-badge">¿Por qué Synaptica?</span>
              <h2 className="section-title">
                Diseñado para empresas que valoran la eficiencia
              </h2>
              <p className="section-description">
                Synaptica SGI combina tecnología de punta con una experiencia de
                usuario excepcional para ofrecerte la mejor herramienta de
                gestión del mercado.
              </p>

              <div className="features-list">
                {features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <div className="feature-icon">
                      <feature.icon size={24} />
                    </div>
                    <div className="feature-text">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                className="btn-outline"
                onClick={() => navigate("/app-menu")}
              >
                Explorar funcionalidades
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="features-visual">
              <div className="visual-card main">
                <div className="visual-header">
                  <div className="visual-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span className="visual-title">Dashboard</span>
                </div>
                <div className="visual-content">
                  <div className="visual-stat">
                    <BarChart3 size={32} />
                    <div>
                      <span className="visual-number">152</span>
                      <span className="visual-label">Horas registradas</span>
                    </div>
                  </div>
                  <div className="visual-progress">
                    <div
                      className="progress-bar"
                      style={{ width: "78%" }}
                    ></div>
                  </div>
                  <div className="visual-items">
                    <div className="visual-item approved">
                      <CheckCircle size={16} /> 45 Aprobadas
                    </div>
                    <div className="visual-item pending">
                      <Clock size={16} /> 12 Pendientes
                    </div>
                  </div>
                </div>
              </div>

              <div className="visual-card floating notification">
                <CheckCircle size={20} className="success" />
                <div>
                  <strong>Solicitud aprobada</strong>
                  <span>Hace 2 minutos</span>
                </div>
              </div>

              <div className="visual-card floating user-badge">
                <div className="user-avatar">JD</div>
                <div>
                  <strong>Juan Díaz</strong>
                  <span>Supervisor</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>¿Listo para optimizar la gestión de tu equipo?</h2>
            <p>
              Accede a todas las herramientas de Synaptica SGI y comienza a
              gestionar tu equipo de manera más eficiente.
            </p>
            <div className="cta-buttons">
              <button className="btn-cta" onClick={() => navigate("/app-menu")}>
                <Rocket size={20} />
                Acceder a la plataforma
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
