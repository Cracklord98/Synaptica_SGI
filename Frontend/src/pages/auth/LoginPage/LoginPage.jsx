import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button, message, Typography } from "antd";
import { useAuth } from "../../../hooks/useAuth";
import { UserService } from "../../../api/user.api";
import { jwtDecode } from "jwt-decode";
import {
  LockOutlined,
  MailOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import {
  Zap,
  Shield,
  BarChart3,
  Clock,
  Users,
  AlertCircle,
} from "lucide-react";
import "./LoginPage.scss";

const { Text } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (values) => {
    setLoading(true);
    setErrorMsg("");
    try {
      const data = await UserService.login(values.email, values.password);
      const { token } = data;
      const decodedToken = jwtDecode(token);

      if (decodedToken.role) {
        login({ token, role: decodedToken.role });
        navigate("/home");
        message.success(`Bienvenid@ ${decodedToken.unique_name}`);
      } else {
        setErrorMsg("No se pudo determinar el rol del usuario");
      }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {
          setErrorMsg(
            "Correo o contraseña incorrectos. Por favor verifique sus datos.",
          );
        } else {
          setErrorMsg(
            error.response.data?.message ||
              error.response.data?.error ||
              `Error del servidor (${error.response.status})`,
          );
        }
      } else if (error.request) {
        setErrorMsg("Error de conexión - No se pudo conectar al servidor");
      } else {
        setErrorMsg(`Error inesperado: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const highlights = [
    { icon: Clock, text: "Gestión de Tiempo" },
    { icon: BarChart3, text: "Analítica Avanzada" },
    { icon: Shield, text: "Seguridad Empresarial" },
    { icon: Users, text: "Gestión de Talento" },
  ];

  return (
    <div className="login-page">
      {/* Panel izquierdo - Branding */}
      <div className="login-branding">
        <div className="branding-bg">
          <div className="branding-gradient"></div>
          <div className="branding-pattern"></div>
          <div className="branding-orb orb-1"></div>
          <div className="branding-orb orb-2"></div>
          <div className="branding-orb orb-3"></div>
        </div>
        <div className="branding-content">
          <div className="branding-logo">
            <div className="logo-icon">
              <Zap size={32} />
            </div>
            <h1>SYNAPTICA</h1>
            <span className="logo-tag">SGI</span>
          </div>
          <h2 className="branding-headline">
            Sistema de Gestión
            <span className="highlight"> Integral</span>
          </h2>
          <p className="branding-description">
            Centraliza la gestión de tu empresa en una plataforma unificada,
            segura y diseñada para la productividad.
          </p>
          <div className="branding-highlights">
            {highlights.map((item, i) => (
              <div key={i} className="highlight-item">
                <div className="highlight-icon">
                  <item.icon size={18} />
                </div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <div className="branding-footer">
            <p>Decisiones más inteligentes, negocios más humanos.</p>
          </div>
        </div>
      </div>

      {/* Panel derecho - Formulario */}
      <div className="login-form-panel">
        <div className="login-card">
          <div className="login-header">
            <div className="mobile-logo">
              <Zap size={24} className="mobile-logo-icon" />
              <span>SYNAPTICA</span>
            </div>
            <h2 className="welcome-title">Bienvenido de nuevo</h2>
            <p className="welcome-subtitle">
              Ingresa tus credenciales para acceder a tu cuenta
            </p>
          </div>

          <Form
            form={form}
            name="login-form"
            onFinish={handleLogin}
            layout="vertical"
            className="login-form"
            initialValues={{ remember: true }}
          >
            <Form.Item
              name="email"
              label={<span className="form-label">Correo electrónico</span>}
              rules={[
                {
                  required: true,
                  message: "Por favor ingrese su correo electrónico",
                },
                {
                  type: "email",
                  message: "Ingrese un correo electrónico válido",
                },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="correo@empresa.com"
                size="large"
                className="form-input"
                autoComplete="username"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label={<span className="form-label">Contraseña</span>}
              rules={[
                {
                  required: true,
                  message: "Por favor ingrese su contraseña",
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="••••••••"
                size="large"
                className="form-input"
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
                autoComplete="current-password"
              />
            </Form.Item>

            {errorMsg && (
              <div className="login-error-message">
                <AlertCircle size={16} />
                <Text type="danger">{errorMsg}</Text>
              </div>
            )}

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                block
                size="large"
                className="login-button"
              >
                {loading ? "Ingresando..." : "Iniciar Sesión"}
              </Button>
            </Form.Item>

            <div className="login-footer">
              <Text className="footer-text">
                ¿Problemas para ingresar?{" "}
                <a href="mailto:soporte@empresa.com">Contacta al soporte</a>
              </Text>
            </div>
          </Form>

          <div className="login-secure-badge">
            <Shield size={14} />
            <span>Conexión segura y cifrada</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
