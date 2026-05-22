# 💻 Synaptica One - Operations Portal

El **Operations Portal** es la interfaz inteligente de **Synaptica One**, diseñada para ofrecer una experiencia de usuario (UX) fluida, profesional y altamente analítica. Centraliza la gestión de consultoría, talento y crecimiento en una SPA unificada.

---

## 🛠 Stack Tecnológico

- **Framework**: [React 18](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **UI System**: [Ant Design](https://ant.design/) (Corporativo & Profesional)
- **Charts**: [Recharts](https://recharts.org/) (Data Visualization)
- **State Management**: Context API & Custom Hooks
- **Styling**: SCSS con arquitectura modular
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Módulos del Portal

- 📊 **Dashboard Estratégico**: Visualización de KPI's operativos en tiempo real.
- ⏱️ **Activity Tracking**: Registro intuitivo de Timesheets vinculados a proyectos.
- 💰 **Compliance & Payroll**: Gestión de horas extra, compensatarios y pre-nómina.
- 📢 **Marketing Hub**: Control de campañas, inversiones y casos de éxito.
- 👥 **Talent & HR**: Pipeline de selección, gestión de vacantes y perfil del empleado.

---

## 🏗 Arquitectura del Proyecto

El proyecto sigue una estructura modular para garantizar la escalabilidad:

- `/src/api`: Capa de servicios y comunicación con el Backend.
- `/src/components`: Componentes reutilizables divididos en `common`, `forms` y `features`.
- `/src/pages`: Vistas segmentadas por módulos funcionales del negocio.
- `/src/providers`: Envoltorios de contexto para Auth, Configuración y Temas.
- `/src/styles`: Sistema de diseño basado en variables y mixins de SCSS.

Para más detalle, ver: [📁 Guía de Estructura](./ESTRUCTURA.md)

---

## 🔧 Ejecución Local

1. **Instalación**:
   ```bash
   npm install
   ```
2. **Desarrollo**:
   ```bash
   npm run dev
   ```
3. **Producción**:
   ```bash
   npm run build
   ```

---
*Ultima actualización: Marzo 2026*

