# 💻 Synaptica One - Operations Portal

El **Operations Portal** es la interfaz inteligente de **Synaptica One**, diseñada para ofrecer una experiencia de usuario (UX) fluida y analítica a los consultores y niveles directivos de Synaptica.

## 🛠 Stack Tecnológico

- **Framework**: [React 18](https://reactjs.org/) con [Vite](https://vitejs.dev/) para un desarrollo ultra-rápido.
- **Library UI**: [Ant Design (AntD)](https://ant.design/) para una interfaz corporativa coherente y profesional.
- **Dashboarding**: [Recharts](https://recharts.org/) para visualización de datos operacionales en tiempo real.
- **Íconos**: [Lucide React](https://lucide.dev/) para una iconografía limpia y consistente.
- **Gestión de Fechas**: [DayJS](https://day.js.org/) para el manejo preciso de zonas horarias y calendarios.

## 🌟 Características Principales

- **Dashboard 360**: Visualización inmediata de KPI's de proyectos y utilización de talento.
- **Smart Timesheets**: Registro intuitivo de actividades vinculado directamente a proyectos asignados.
- **Compliance Portal**: Flujo visual para la reporte y aprobación de horas extra y compensatorios.
- **Responsive Design**: Adaptado para facilitar el registro de actividades desde múltiples dispositivos.

## 🚀 Despliegue y Ejecución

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

## 🏗 Arquitectura de UI

- `/src/components`: Componentes reutilizables (Botones, Inputs, Layouts).
- `/src/pages`: Vistas segmentadas por módulos (Dashboard, Projects, Compliance).
- `/src/api`: Capa de servicios para comunicación con el Backend.
- `/src/hooks`: Lógica de UI extraída para reutilización y limpieza.

