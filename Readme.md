# Synaptica One - Plataforma de Gestión

**Synaptica ONE** es el ecosistema digital definitivo Synaptica One es el ecosistema digital integral de Synaptica, diseñado para potenciar la gestión de proyectos de consultoría con inteligencia, eficiencia y enfoque en el talento humano.Synaptica One es **el ecosistema digital integral** de Synaptica hoy es una **plataforma de Professional Services Automation (PSA)** que centraliza:

- **Planeación estratégica** de proyectos.
- **Gestión de talento** con enfoque en bienestar y productividad.
- **Seguimiento operativo** en tiempo real.
- **Optimización de tiempos** basadas en métricas claras.


Esta solución permite a los líderes de Synaptica tomar decisiones basadas en datos reales sobre la eficiencia de los equipos, la rentabilidad de los proyectos y el bienestar de nuestros consultores, asegurando que cada hora invertida genere valor estratégico.

---

## 🚀 Valor Estratégico de la Plataforma

A diferencia de un gestor de tiempos convencional, **Synaptica One** ofrece:
- **Visibilidad 360°:** Control total sobre quién está haciendo qué, en qué proyecto y bajo qué presupuesto.
- **Cumplimiento Legal Automatizado:** Motor de cálculo inteligente que aplica las normativas laborales vigentes (Ley 50 de 1990) sin intervención manual.
- **Optimización de Recursos:** Identificación de cuellos de botella y sobrecargas de trabajo antes de que afecten la entrega al cliente.
- **Cultura de Transparencia:** Los consultores tienen total visibilidad sobre sus tiempos reportados, compensaciones ganadas y estados de aprobación.

---

## 🛠 Módulos de Gestión Integral

### 1. Centro de Gestión de Proyectos (Project Hub)
*El corazón operativo de la consultoría.*
- **Control de Presupuestos:** Gestión de `Budget Hours` por proyecto para evitar el sobrecosto.
- **Resource Allocation:** Sistema de asignación de roles específicos (Lead, Analyst, Developer, Consultant) por proyecto.
- **Ciclo de Vida del Proyecto:** Monitoreo de estados desde la planeación hasta el cierre exitoso.
- **Relacionamiento con Clientes:** Repositorio centralizado de stakeholders y detalles contractuales.

### 2. Ecosistema de Actividades y Timesheets (Activity Matrix)
*Productividad medida con precisión.*
- **Smart Reporting:** Registro de actividades categorizadas (Proyecto, Formación, Soporte, Reuniones).
- **Control de Pendientes:** Seguimiento de fechas estimadas vs. reales de cumplimiento de tareas.
- **Auditoría de Managers:** Flujo de validación para asegurar que el esfuerzo reportado esté alineado con los objetivos del cliente.

### 3. Motor de Gestión de Tiempos y Compensaciones (Compliance Engine)
*Garantizando la justicia laboral y el cumplimiento normativo.*
- **Cálculo de Horas Extra:** Determinación automática de recargos nocturnos y festivos mediante un algoritmo distribuido que analiza el cruce de franjas horarias.
- **Gestión de Compensatorios:** Workflow para que los consultores soliciten días de descanso en lugar de pagos, optimizando el flujo de caja y el balance personal.
- **Protocolo de Acceso Seguro:** Notificaciones automáticas por email para autorizar ingresos a oficina/labores en días de descanso o festivos, integrando a los equipos de seguridad física y monitoreo.
- **Calendario Legislativo:** Integración con festivos de Colombia, calculando automáticamente puentes y traslados de ley.

### 4. Inteligencia de Negocios y Reporting (Operational BI)
*Transformando registros en insights.*
- **Visual Analytics:** Dashboard interactivo basado en `Recharts` para monitorear la salud operativa en tiempo real.
- **Exportación Data-Ready:** Generación de reportes financieros en Excel para integraciones masivas con sistemas de nómina externos.
- **Filtrado Dimensional:** Consultas por proyecto, consultor, rango de fechas y estados administrativos.

### 5. Administración y Seguridad de Identidad
*Protección de la información estratégica.*
- **Seguridad Multicapa:** Implementación de JWT (JSON Web Tokens) con mecanismos de rotación de Refresh Tokens.
- **RBAC (Role Based Access Control):** Interfaz adaptativa que muestra herramientas específicas según el perfil (Consultor, Manager, Admin).
- **Integridad de Datos:** Cifrado de credenciales con algoritmos de hash de última generación (BCrypt).

---

## 🏗 Arquitectura y Stack Tecnológico

Synaptica One utiliza las tecnologías más robustas del mercado para asegurar alta disponibilidad y escalabilidad:

- **Frontend (UX Layer):**
  - **Framework:** React con Vite para una compilación ultra-rápida.
  - **Diseño:** Ant Design, proporcionando una interfaz limpia y profesional.
  - **Estado:** Context API para la gestión global de configuraciones y sesiones.
- **Backend (Service Layer):**
  - **Core:** .NET 8 Web API, enfocado en alto rendimiento y escalabilidad.
  - **ORM:** Entity Framework Core 9 para una gestión de datos eficiente.
  - **Logic:** Servicios desacoplados para validaciones, cálculos legales y envío de notificaciones.
- **Infraestructura & Datos:**
  - **Database:** PostgreSQL, garantizando integridad y soporte para queries complejos.
  - **Containerization:** Docker & Docker Compose para garantizar que el sistema funcione en cualquier entorno de manera idéntica.

---

## 🐳 Despliegue Rápido (Entorno Unificado)

Para levantar el ecosistema completo (Frontend, Backend y DB):
```bash
docker-compose up --build
```
*Acceso:*
- **Frontend:** [http://localhost:5173](http://localhost:5173)
- **API Swagger:** [http://localhost:7086/swagger](http://localhost:7086/swagger)

---

## 🛠 Guía de Desarrollo Local

Si prefiere ejecutar los componentes de manera independiente:

1. **Base de Datos:** Asegúrese de tener PostgreSQL corriendo y ejecute las migraciones:
   ```bash
   cd Backend
   dotnet ef database update
   ```
2. **Backend API:**
   ```bash
   cd Backend
   dotnet run
   ```
3. **Frontend SPA:**
   ```bash
   cd Frontend
   npm install
   npm run dev
   ```


---

## 🤝 Contribución y Feedback

Synaptica One está en constante evolución. Si tienes ideas para mejorar la plataforma o encuentras algún error, contáctanos:
- **Reporte de bugs**: [enlace al repositorio o formulario].
- **Sugerencias**: envía un correo a feedback@synaptica.com.co.

---


© 2026 **Synaptica** - *Leading the Data Strategy Era. Todos los derechos reservados.*
Elaborado por Andrés Felipe Toro González.

