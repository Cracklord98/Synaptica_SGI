import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getPayrollStats } from "../../../api/payroll.api";
import "./PayrollDashboard.scss";
import {
  DollarSign,
  Calendar,
  Heart,
  Palmtree,
  Clock,
  FileText,
  Shield,
  CalendarDays,
  TrendingUp,
  Users,
  ArrowLeft,
} from "lucide-react";

const PayrollDashboard = () => {
  const navigate = useNavigate();
  const [hoveredItem, setHoveredItem] = useState(null);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    pendingExtraHours: 0,
    activePeriods: 0,
    conceptsCount: 0
  });

  const fetchPayrollData = useCallback(async () => {
    try {
      const data = await getPayrollStats();
      setStats(data);
    } catch (error) {
      console.error("Error fetching payroll stats:", error);
    }
  }, []);

  useEffect(() => {
    fetchPayrollData();
  }, [fetchPayrollData]);

  const payrollModules = [
    {
      id: "extra-hours",
      title: "Horas Extra",
      subtitle: "Gestión y aprobación de tiempo adicional",
      icon: Clock,
      path: "/payroll/extra-hours",
      color: "blue",
      stats: { pending: stats.pendingExtraHours || 0, approved: 0 },
    },
    {
      id: "severance",
      title: "Cesantías",
      subtitle: "Liquidación y retiro de cesantías",
      icon: DollarSign,
      path: "/payroll/severance",
      color: "green",
      stats: { requests: 0, processed: 0 },
    },
    {
      id: "disability",
      title: "Incapacidades",
      subtitle: "Registro y seguimiento de incapacidades",
      icon: Heart,
      path: "/payroll/disability",
      color: "red",
      stats: { active: 0, total: 0 },
    },
    {
      id: "vacation",
      title: "Vacaciones",
      subtitle: "Solicitud y aprobación de vacaciones",
      icon: Palmtree,
      path: "/payroll/vacation",
      color: "teal",
      stats: { pending: 0, approved: 0 },
    },
    {
      id: "paid-leave",
      title: "Permisos Remunerados",
      subtitle: "Permisos con goce de sueldo",
      icon: Calendar,
      path: "/payroll/paid-leave",
      color: "purple",
      stats: { pending: 0, approved: 0 },
    },
    {
      id: "payroll-calendar",
      title: "Calendario de Nómina",
      subtitle: "Fechas de pago y liquidaciones",
      icon: CalendarDays,
      path: "/payroll/calendar",
      color: "indigo",
      stats: { nextPayday: "15 Ene" },
    },
    {
      id: "certifications",
      title: "Certificaciones Laborales",
      subtitle: "Solicitud de certificados y constancias",
      icon: FileText,
      path: "/payroll/certifications",
      color: "amber",
      stats: { pending: 2, generated: 156 },
    },
    {
      id: "social-security",
      title: "Seguridad Social",
      subtitle: "Aportes a salud, pensión y riesgos",
      icon: Shield,
      path: "/payroll/social-security",
      color: "slate",
      stats: { employees: 120, upToDate: true },
    },
    {
      id: "compensation",
      title: "Tiempo Compensatorio",
      subtitle: "Gestión de días compensatorios",
      icon: TrendingUp,
      path: "/payroll/compensation",
      color: "cyan",
      stats: { pending: 6, approved: 18 },
    },
  ];

  return (
    <div className="payroll-dashboard">
      <header className="payroll-header">
        <button className="back-button" onClick={() => navigate("/home")}>
          <ArrowLeft size={20} />
          <span>Volver al menú</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <DollarSign size={32} />
          </div>
          <div className="header-text">
            <h1>Nómina</h1>
            <p>Gestión integral de nómina y beneficios laborales</p>
          </div>
        </div>
      </header>

      <div className="payroll-stats-bar">
        <div className="stat-item">
          <Users size={20} />
          <div className="stat-content">
            <span className="stat-value">{stats.totalEmployees}</span>
            <span className="stat-label">Empleados Activos</span>
          </div>
        </div>
        <div className="stat-item">
          <Clock size={20} />
          <div className="stat-content">
            <span className="stat-value">{stats.pendingExtraHours}</span>
            <span className="stat-label">Horas Extra Pendientes</span>
          </div>
        </div>
        <div className="stat-item">
          <CalendarDays size={20} />
          <div className="stat-content">
            <span className="stat-value">{stats.activePeriods}</span>
            <span className="stat-label">Periodos Activos</span>
          </div>
        </div>
      </div>

      <main className="payroll-content">
        <div className="modules-grid">
          {payrollModules.map((module) => {
            const IconComponent = module.icon;
            return (
              <div
                key={module.id}
                className={`module-card ${module.color} ${
                  hoveredItem === module.id ? "hovered" : ""
                }`}
                onClick={() => navigate(module.path)}
                onMouseEnter={() => setHoveredItem(module.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="card-header">
                  <div className="icon-container">
                    <IconComponent size={24} />
                  </div>
                  <div className="card-arrow">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M7.5 15L12.5 10L7.5 5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
                <div className="card-body">
                  <h3>{module.title}</h3>
                  <p>{module.subtitle}</p>
                </div>
                <div className="card-footer">
                  {module.stats.pending !== undefined && (
                    <span className="badge pending">
                      {module.stats.pending} pendientes
                    </span>
                  )}
                  {module.stats.active !== undefined && (
                    <span className="badge active">
                      {module.stats.active} activas
                    </span>
                  )}
                  {module.stats.nextPayday && (
                    <span className="badge info">
                      Próximo: {module.stats.nextPayday}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default PayrollDashboard;
