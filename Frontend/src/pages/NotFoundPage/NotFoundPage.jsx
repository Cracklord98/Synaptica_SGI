import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import './NotFoundPage.scss';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      {/* Background decoration */}
      <div className="not-found-bg">
        <div className="not-found-orb orb-1" />
        <div className="not-found-orb orb-2" />
      </div>

      <div className="not-found-content">
        {/* Animated 404 */}
        <div className="not-found-code">
          <span className="digit">4</span>
          <span className="digit zero">
            <div className="zero-inner" />
          </span>
          <span className="digit">4</span>
        </div>

        <h1 className="not-found-title">Página no encontrada</h1>
        <p className="not-found-description">
          Lo sentimos, la página que buscas no existe o ha sido movida.
          Verifica la URL o regresa al inicio.
        </p>

        <div className="not-found-actions">
          <button
            className="not-found-btn primary"
            onClick={() => navigate('/home')}
          >
            <Home size={18} />
            Ir al inicio
          </button>
          <button
            className="not-found-btn secondary"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
            Volver atrás
          </button>
        </div>

        <div className="not-found-brand">
          Synaptica <span className="brand-tag">SGI</span>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
