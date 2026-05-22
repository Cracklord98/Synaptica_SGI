import { useEffect, useRef } from "react";
import { Switch, Tooltip, message } from "antd";
import { Clock, Calendar, TrendingUp, Scale, Sparkles, Info } from "lucide-react";
import gsap from "gsap";
import ExtraHoursSettings from "../../../components/features/extraHours/ExtraHoursSettings/ExtraHoursSettings";
import { useConfig } from "../../../hooks/useConfig";
import "./ExtraHoursSettingsPage.scss";

const Settings = () => {
  const { isReforma2026, setIsReforma2026 } = useConfig();
  const cardsRef = useRef(null);

  useEffect(() => {
    // Check if the user prefers reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion && cardsRef.current) {
      // GSAP staggered entry animation for the glassmorphism cards
      gsap.fromTo(
        cardsRef.current.querySelectorAll(".glass-card"),
        {
          opacity: 0,
          y: 40,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "back.out(1.2)",
        }
      );
    }
  }, []);

  const handleToggleChange = (checked) => {
    setIsReforma2026(checked);
    message.info(
      `Simulación legal cambiada: ${
        checked
          ? "Post-Reforma 2026 (Transición de jornada y recargos activa)"
          : "Pre-Reforma (Ley 50 original)"
      }`
    );

    // Minor toggle bounce animation if motion is enabled
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      gsap.fromTo(
        ".reform-toggle-container",
        { scale: 0.96 },
        { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.3)" }
      );
    }
  };

  return (
    <div className="settingsMenu">
      <header className="page__header">
        <div className="reform-toggle-container">
          <div className="toggle-label-group">
            <Sparkles className="sparkles-icon" size={18} />
            <span className="toggle-title">Reforma Laboral 2026</span>
            <Tooltip title="Alterna entre las reglas anteriores y las nuevas de la Reforma de 2026 en tiempo real. Esto impactará de inmediato los gráficos y reportes de horas extras en el frontend.">
              <Info size={14} className="info-icon" />
            </Tooltip>
          </div>
          <div className="toggle-switch-wrapper">
            <span className={`switch-state-label ${!isReforma2026 ? "active" : ""}`}>
              Pre‑Reforma (Ley 50)
            </span>
            <Switch
              checked={isReforma2026}
              onChange={handleToggleChange}
              className={`custom-reform-switch ${isReforma2026 ? "active" : ""}`}
            />
            <span className={`switch-state-label ${isReforma2026 ? "active" : ""}`}>
              Post‑Reforma (2026)
            </span>
          </div>
        </div>
      </header>

      <h2>Parámetros Horas Extra</h2>
      <div className="settings__container">
        <aside className="settings__article-redesign">
          <h3>Legislación Colombiana 2026</h3>
          <div className="glass-cards-container" ref={cardsRef}>
            <div className="glass-card">
              <div className="card-header">
                <Clock className="card-icon" size={20} />
                <h4>Jornada Semanal (Ley 2101)</h4>
              </div>
              <p>
                Reducción gradual de la jornada de 48h a <strong>42 horas semanales</strong> sin reducción salarial.
              </p>
              <ul>
                <li>Primer semestre 2026: <strong>44 horas/semana</strong> (divisor 220).</li>
                <li>Julio 15, 2026: <strong>42 horas/semana</strong> (divisor 210).</li>
              </ul>
            </div>

            <div className="glass-card">
              <div className="card-header">
                <Calendar className="card-icon" size={20} />
                <h4>Jornada Nocturna</h4>
              </div>
              <p>
                El inicio de la jornada nocturna se adelanta 2 horas, incrementando las horas con derecho a recargo.
              </p>
              <ul>
                <li>Antes (Ley 50): Comienza a las 21:00.</li>
                <li>Ahora (Reforma): Comienza a las <strong>19:00 (7:00 PM)</strong>.</li>
              </ul>
            </div>

            <div className="glass-card">
              <div className="card-header">
                <TrendingUp className="card-icon" size={20} />
                <h4>Recargos Festivos</h4>
              </div>
              <p>
                Aumento del recargo por trabajar domingos/festivos, que sube del 80% al <strong>90%</strong> en Julio 2026.
              </p>
              <ul>
                <li>Hora extra diurna festiva: <strong>2.15x</strong> (antes 2.0x).</li>
                <li>Hora extra nocturna festiva: <strong>2.65x</strong> (antes 2.5x).</li>
              </ul>
            </div>

            <div className="glass-card">
              <div className="card-header">
                <Scale className="card-icon" size={20} />
                <h4>Límites Legales</h4>
              </div>
              <p>
                Límites estrictos para resguardar la salud ocupacional del trabajador.
              </p>
              <ul>
                <li>Máximo diario: <strong>2 horas</strong> extras.</li>
                <li>Máximo semanal: <strong>12 horas</strong> extras.</li>
                <li>Exceder estos límites activa alertas neón en reportes.</li>
              </ul>
            </div>
          </div>
        </aside>

        <section className="settings__form">
          <ExtraHoursSettings />
        </section>
      </div>
    </div>
  );
};

export default Settings;
