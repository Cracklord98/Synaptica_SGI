import {
  Zap,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Globe,
  Shield,
  Building2,
} from "lucide-react";
import "./Footer.scss";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <Zap size={28} />
              <span>Synaptica SGI</span>
            </div>
            <p className="footer-tagline">
              Somos tu socio estratégico en analítica, ingeniería y ciencia de
              datos. Soluciones personalizadas, confiables y escalables.
            </p>
            <div className="footer-social">
              <a
                href="https://co.linkedin.com/company/synaptica-s-a-s"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://synaptica.co"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
              >
                <Globe size={18} />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Plataforma</h4>
              <ul>
                <li>Gestión de Horas Extra</li>
                <li>Control de Actividades</li>
                <li>Gestión de Proyectos</li>
                <li>Reportes y Analítica</li>
                <li>Compensaciones</li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Empresa</h4>
              <ul>
                <li>Sobre Nosotros</li>
                <li>Casos de Éxito</li>
                <li>Carreras</li>
                <li>Blog</li>
                <li>Contacto</li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Contacto</h4>
              <ul className="contact-list">
                <li>
                  <Mail size={14} />
                  <span>soporte@synaptica.co</span>
                </li>
                <li>
                  <Phone size={14} />
                  <span>+57 (1) 234-5678</span>
                </li>
                <li>
                  <MapPin size={14} />
                  <span>Bogotá, Colombia</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <p>© {currentYear} Synaptica SGI. Todos los derechos reservados.</p>
            <div className="footer-legal-links">
              <a href="#privacy">Política de Privacidad</a>
              <span>|</span>
              <a href="#terms">Términos de Uso</a>
              <span>|</span>
              <a href="#cookies">Cookies</a>
            </div>
          </div>
          <div className="footer-badges">
            <div className="footer-badge">
              <Shield size={14} />
              <span>ISO 27001</span>
            </div>
            <div className="footer-badge">
              <Building2 size={14} />
              <span>SOC 2</span>
            </div>
          </div>
          <div className="footer-version">
            <span>Versión 2.1.0</span>
            <span className="separator">•</span>
            <span>Build 2025.01</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
