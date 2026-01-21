import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PayrollCalendarPage.scss";
import {
  CalendarDays,
  DollarSign,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Bell,
} from "lucide-react";

const PayrollCalendarPage = () => {
  const navigate = useNavigate();
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 0, 1)); // Enero 2026

  // Eventos de nómina
  const payrollEvents = [
    {
      date: "2026-01-15",
      type: "payday",
      title: "Pago de Nómina Quincenal",
      description: "Primera quincena de enero",
    },
    {
      date: "2026-01-30",
      type: "payday",
      title: "Pago de Nómina Quincenal",
      description: "Segunda quincena de enero",
    },
    {
      date: "2026-01-10",
      type: "deadline",
      title: "Fecha límite novedades",
      description: "Última fecha para reportar novedades",
    },
    {
      date: "2026-01-25",
      type: "deadline",
      title: "Fecha límite novedades",
      description: "Última fecha para reportar novedades segunda quincena",
    },
    {
      date: "2026-01-05",
      type: "taxes",
      title: "Pago Seguridad Social",
      description: "Vencimiento aportes parafiscales",
    },
    {
      date: "2026-02-14",
      type: "payday",
      title: "Pago de Nómina Quincenal",
      description: "Primera quincena de febrero",
    },
    {
      date: "2026-02-05",
      type: "taxes",
      title: "Pago Seguridad Social",
      description: "Vencimiento aportes parafiscales",
    },
  ];

  const upcomingEvents = payrollEvents
    .filter((e) => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);

  const getEventTypeConfig = (type) => {
    const config = {
      payday: { color: "#10b981", icon: DollarSign, label: "Pago de Nómina" },
      deadline: { color: "#f59e0b", icon: AlertCircle, label: "Fecha Límite" },
      taxes: {
        color: "#6366f1",
        icon: CheckCircle,
        label: "Impuestos/Aportes",
      },
      holiday: { color: "#ec4899", icon: CalendarDays, label: "Festivo" },
    };
    return config[type] || config.payday;
  };

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split("T")[0];
    return payrollEvents.filter((e) => e.date === dateStr);
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    // Días vacíos antes del primer día del mes
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Días del mes
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day,
      );
      const events = getEventsForDate(date);
      const isToday = date.toDateString() === new Date().toDateString();

      days.push(
        <div
          key={day}
          className={`calendar-day ${isToday ? "today" : ""} ${
            events.length > 0 ? "has-events" : ""
          }`}
        >
          <span className="day-number">{day}</span>
          {events.length > 0 && (
            <div className="day-events">
              {events.map((event, idx) => {
                const config = getEventTypeConfig(event.type);
                return (
                  <div
                    key={idx}
                    className="event-dot"
                    style={{ backgroundColor: config.color }}
                    title={event.title}
                  ></div>
                );
              })}
            </div>
          )}
        </div>,
      );
    }

    return days;
  };

  const prevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1),
    );
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1),
    );
  };

  const monthNames = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  return (
    <div className="payroll-calendar-page">
      <header className="page-header">
        <button className="back-button" onClick={() => navigate("/payroll")}>
          <ArrowLeft size={20} />
          <span>Volver a Nómina</span>
        </button>
        <div className="header-content">
          <div className="header-icon">
            <CalendarDays size={28} />
          </div>
          <div className="header-text">
            <h1>Calendario de Nómina</h1>
            <p>Fechas de pago, límites y vencimientos importantes</p>
          </div>
        </div>
      </header>

      <div className="calendar-layout">
        {/* Calendario principal */}
        <div className="calendar-section">
          <div className="calendar-header">
            <button className="nav-button" onClick={prevMonth}>
              <ChevronLeft size={20} />
            </button>
            <h2>
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h2>
            <button className="nav-button" onClick={nextMonth}>
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="calendar-weekdays">
            <span>Dom</span>
            <span>Lun</span>
            <span>Mar</span>
            <span>Mié</span>
            <span>Jue</span>
            <span>Vie</span>
            <span>Sáb</span>
          </div>

          <div className="calendar-grid">{renderCalendar()}</div>

          {/* Leyenda */}
          <div className="calendar-legend">
            {["payday", "deadline", "taxes"].map((type) => {
              const config = getEventTypeConfig(type);
              return (
                <div key={type} className="legend-item">
                  <span
                    className="legend-dot"
                    style={{ backgroundColor: config.color }}
                  ></span>
                  <span>{config.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Próximos eventos */}
        <div className="events-section">
          <div className="events-header">
            <Bell size={20} />
            <h3>Próximos Eventos</h3>
          </div>
          <div className="events-list">
            {upcomingEvents.map((event, idx) => {
              const config = getEventTypeConfig(event.type);
              const Icon = config.icon;
              return (
                <div key={idx} className="event-card">
                  <div
                    className="event-icon"
                    style={{ backgroundColor: config.color }}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="event-info">
                    <span className="event-date">
                      {new Date(event.date).toLocaleDateString("es-CO", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                    <h4>{event.title}</h4>
                    <p>{event.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Resumen anual */}
          <div className="annual-summary">
            <h3>Resumen Anual 2026</h3>
            <div className="summary-stats">
              <div className="summary-item">
                <span className="summary-value">24</span>
                <span className="summary-label">Pagos de Nómina</span>
              </div>
              <div className="summary-item">
                <span className="summary-value">12</span>
                <span className="summary-label">Pagos Seg. Social</span>
              </div>
              <div className="summary-item">
                <span className="summary-value">18</span>
                <span className="summary-label">Días Festivos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayrollCalendarPage;
