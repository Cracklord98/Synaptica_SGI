import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button, message, Typography, Carousel, Modal } from "antd";
import { useAuth } from "../../../hooks/useAuth";
import { login as loginApi } from "../../../api/user.api";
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
  LayoutGrid,
} from "lucide-react";
import "./LoginPage.scss";
import logo from "../../../assets/images/synaptica-logo.webp";

const { Text } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [errorMsg, setErrorMsg] = useState("");
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [registerForm] = Form.useForm();

  const handleRegisterSubmit = async (values) => {
    // Simulación de envío de solicitud
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsRegisterOpen(false);
      registerForm.resetFields();
      message.success(
        "Solicitud enviada a RRHH. Te contactaremos pronto.",
        5
      );
    }, 1500);
  };

  const handleLogin = async (values) => {
    setLoading(true);
    setErrorMsg("");
    try {
      const data = await loginApi(values.email, values.password);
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
              <img src={logo} alt="Synaptica Logo" style={{ width: '220px', height: 'auto' }} />
            </div>
            {/* Logo text removed as it is part of the image */}
          </div>
          <h2 className="branding-headline">
            Sistema de Gestión
            <span className="highlight"> Integral</span>
          </h2>
          <p className="branding-description">
            Plataforma unificada para la administración eficiente de recursos, proyectos y capital humano.
          </p>
          <div className="branding-highlights-carousel">
             <Carousel autoplay effect="fade" autoplaySpeed={3000} dots={false}>
              {[
                { icon: LayoutGrid, text: "Gestión Centralizada", desc: "Toda tu empresa en un solo lugar" },
                { icon: BarChart3, text: "Reportes Inteligentes", desc: "Decisiones basadas en datos reales" },
                { icon: Shield, text: "Seguridad Avanzada", desc: "Control de accesos y auditoría total" },
                { icon: Users, text: "Gestión de Talento", desc: "Optimiza el recurso humano" },
                { icon: Zap, text: "Automatización", desc: "Flujos de trabajo eficientes" },
              ].map((item, i) => (
                <div key={i} className="highlight-slide">
                  <div className="highlight-icon large">
                    <item.icon size={32} />
                  </div>
                   <h3>{item.text}</h3>
                   <p>{item.desc}</p>
                </div>
              ))}
            </Carousel>
          </div>
          <div className="branding-footer">
            <p>© 2026 Synaptica SGI. Todos los derechos reservados.</p>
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
                ¿No tienes cuenta?{" "}
                <Button 
                  type="link" 
                  className="link-button"
                  onClick={() => setIsRegisterOpen(true)}
                >
                  Solicitar Registro
                </Button>
              </Text>
            </div>
          </Form>

          <div className="login-secure-badge">
            <Shield size={14} />
            <span>Conexión segura y cifrada</span>
          </div>
        </div>
      </div>

      {/* Modal de Registro Refinado */}
      <Modal
        title={null}
        open={isRegisterOpen}
        onCancel={() => setIsRegisterOpen(false)}
        footer={null}
        destroyOnClose
        centered
        width={500}
        className="registration-modal"
      >
        <div className="modal-header">
          <div className="modal-icon">
            <Users size={32} />
          </div>
          <h3>Solicitud de Acceso</h3>
          <p>Únete a la plataforma Synaptica SGI</p>
        </div>

        <Form
          form={registerForm}
          layout="vertical"
          onFinish={handleRegisterSubmit}
          className="registration-form"
        >
          <div className="form-row">
            <Form.Item
              name="fullName"
              label="Nombre Completo"
              rules={[{ required: true, message: "Ingresa tu nombre completo" }]}
            >
              <Input placeholder="Ej. Juan Pérez" prefix={<Users size={18} />} size="large" />
            </Form.Item>
          </div>

          <Form.Item
            name="email"
            label="Correo Corporativo"
            rules={[
              { required: true, message: "Ingresa tu correo" },
              { type: "email", message: "Correo inválido" },
            ]}
          >
            <Input placeholder="juan.perez@empresa.com" prefix={<MailOutlined />} size="large" />
          </Form.Item>

          <Form.Item
            name="area"
            label="Área / Departamento"
            rules={[{ required: true, message: "Selecciona tu área" }]}
          >
            <Input placeholder="Ej. Tecnología, Finanzas, RRHH" prefix={<LayoutGrid size={18} />} size="large" />
          </Form.Item>

          <div className="modal-footer">
            <Button onClick={() => setIsRegisterOpen(false)} size="large">
              Cancelar
            </Button>
            <Button type="primary" htmlType="submit" loading={loading} size="large" className="submit-btn">
              Enviar Solicitud
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default Login;
