import { Component } from 'react';
import PropTypes from 'prop-types';

/**
 * ErrorBoundary - Captura errores de renderizado en React
 * y muestra una UI amigable en lugar de una pantalla blanca.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ErrorBoundary] Error capturado:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/home';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.container}>
          <div style={styles.card}>
            <div style={styles.iconWrapper}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f1a323"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <h1 style={styles.title}>Algo salió mal</h1>
            <p style={styles.description}>
              Ha ocurrido un error inesperado. El equipo ha sido notificado.
            </p>
            {this.state.error && (
              <pre style={styles.errorDetail}>
                {this.state.error.message}
              </pre>
            )}
            <button onClick={this.handleReset} style={styles.button}>
              Volver al inicio
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1b2e 0%, #252742 100%)',
    padding: '2rem',
    fontFamily: "'Roboto', sans-serif",
  },
  card: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '24px',
    padding: '3.5rem',
    maxWidth: '480px',
    textAlign: 'center',
    backdropFilter: 'blur(16px)',
  },
  iconWrapper: {
    marginBottom: '1.5rem',
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: 800,
    color: '#ffffff',
    marginBottom: '0.75rem',
    letterSpacing: '-0.02em',
  },
  description: {
    fontSize: '1rem',
    color: 'rgba(255, 255, 255, 0.6)',
    lineHeight: 1.7,
    marginBottom: '1.5rem',
  },
  errorDetail: {
    fontSize: '0.8rem',
    color: 'rgba(255, 255, 255, 0.35)',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '12px',
    padding: '1rem',
    marginBottom: '2rem',
    overflowX: 'auto',
    textAlign: 'left',
    maxHeight: '120px',
  },
  button: {
    padding: '14px 36px',
    fontSize: '1rem',
    fontWeight: 700,
    background: 'linear-gradient(135deg, #f1a323 0%, #af6f2a 100%)',
    color: '#1a1b2e',
    border: 'none',
    borderRadius: '14px',
    cursor: 'pointer',
    letterSpacing: '0.02em',
    boxShadow: '0 8px 25px rgba(241, 163, 35, 0.3)',
    transition: 'all 0.3s ease',
  },
};

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ErrorBoundary;
