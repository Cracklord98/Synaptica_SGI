# 📁 Estructura del Frontend - Synaptica.NET

## 🎯 Organización del Proyecto

El frontend ha sido reorganizado siguiendo las mejores prácticas de React para mejorar la mantenibilidad y escalabilidad.

### 📂 Estructura de Carpetas

```
src/
├── api/                          # Servicios API (anteriormente services/)
│   ├── activity.api.js
│   ├── config.api.js
│   ├── employee.api.js
│   ├── extraHour.api.js
│   ├── project.api.js
│   ├── user.api.js
│   └── index.js
│
├── assets/                       # Recursos estáticos
│   ├── images/
│   └── react.svg
│
├── components/                   # Componentes reutilizables
│   ├── common/                   # Componentes comunes
│   │   ├── Header/
│   │   ├── Layout/
│   │   ├── ProtectedRoute/
│   │   └── ThemeToggle/
│   │
│   ├── forms/                    # Formularios
│   │   ├── FormExtraHour/
│   │   ├── IngresoAutorizacionForm/
│   │   └── SolicitudCompensacionForm/
│   │
│   ├── modals/                   # Modales
│   │   └── ChangePasswordModal/
│   │
│   ├── features/                 # Componentes por funcionalidad
│   │   ├── employee/
│   │   │   ├── EmployeeInfo/
│   │   │   └── EmployeeManagement/
│   │   ├── extraHours/
│   │   │   ├── ExtraHoursDashboard/
│   │   │   ├── ExtraHoursMenu/
│   │   │   ├── ExtraHoursSettings/
│   │   │   └── UpdateDeleteApprove/
│   │   ├── reports/
│   │   │   └── ReportInfo/
│   │   └── authorization/
│   │       ├── GestionAutorizaciones/
│   │       └── GestionSolicitudesCompensacion/
│   │
│   └── index.js                  # Exportaciones centralizadas
│
├── config/                       # Configuraciones (futuro uso)
│
├── context/                      # Contextos de React
│   ├── AuthContext.jsx
│   ├── ConfigContext.jsx
│   └── index.js
│
├── environments/                 # Variables de entorno
│   ├── api.config.js
│   └── http-headers.js
│
├── hooks/                        # Custom hooks
│   ├── useAuth.js
│   ├── useConfig.js
│   └── index.js
│
├── pages/                        # Páginas/Vistas
│   ├── auth/
│   │   └── LoginPage/
│   ├── home/
│   │   └── HomePage/
│   ├── extraHours/
│   │   ├── AddExtrahourPage/
│   │   ├── UpdateDeleteApprovePage/
│   │   └── ReportsPage/
│   ├── authorization/
│   │   ├── IngresoAutorizacionPage/
│   │   └── GestionSolicitudesCompensacionPage/
│   ├── compensation/
│   │   └── SolicitudCompensacionPage/
│   ├── activityTracking/
│   │   └── ActivityTrackingPage/
│   ├── projectManagement/
│   │   └── ProjectManagementPage/
│   └── departments/
│       ├── HumanResources/
│       ├── Marketing/
│       ├── Payroll/
│       └── Settings/
│
├── providers/                    # Providers de React
│   ├── AuthProvider.jsx
│   ├── ConfigProvider.jsx
│   └── index.js
│
├── styles/                       # Estilos globales (anteriormente scss/)
│   ├── base/
│   ├── utils/
│   └── _index.scss
│
├── utils/                        # Utilidades puras
│   ├── generateXLSReport.js
│   └── tableColumns.jsx
│
├── App.jsx                       # Componente principal
├── App.scss
├── index.scss                    # Estilos globales de entrada
└── main.jsx                      # Punto de entrada
```

## 🔄 Cambios Principales

### ✅ Servicios → API
- **Antes:** `src/services/`
- **Ahora:** `src/api/`
- **Cambios:** Renombrado de archivos con sufijo `.api.js`
  - `employeeService.js` → `employee.api.js`
  - `UserService.js` → `user.api.js`
  - etc.

### ✅ Contextos y Providers Separados
- **Antes:** Todo en `src/utils/`
- **Ahora:** 
  - Contextos en `src/context/`
  - Providers en `src/providers/`
  - Hooks en `src/hooks/`

### ✅ Componentes Organizados por Tipo
- **common/**: Componentes compartidos (Header, Layout, etc.)
- **forms/**: Todos los formularios
- **modals/**: Todos los modales
- **features/**: Componentes agrupados por funcionalidad de negocio

### ✅ Páginas Organizadas por Módulo
- Cada página ahora tiene su propia carpeta con sus archivos relacionados
- Agrupadas por funcionalidad (auth, extraHours, departments, etc.)

### ✅ Estilos
- **Antes:** `src/scss/`
- **Ahora:** `src/styles/`

## 📝 Convenciones de Importación

### Importar desde API
```javascript
// ✅ Correcto
import { getAllEmployees } from '../../../api/employee.api';
import { UserService } from '../../../api/user.api';

// También puedes usar el index
import { getAllEmployees, UserService } from '../../../api';
```

### Importar Hooks
```javascript
// ✅ Correcto
import { useAuth } from '../../../hooks/useAuth';
import { useConfig } from '../../../hooks/useConfig';

// O desde el index
import { useAuth, useConfig } from '../../../hooks';
```

### Importar Contextos
```javascript
// ✅ Correcto
import { AuthContext } from '../../../context/AuthContext';
import ConfigContext from '../../../context/ConfigContext';

// O desde el index
import { AuthContext, ConfigContext } from '../../../context';
```

### Importar Providers
```javascript
// ✅ Correcto
import { AuthProvider } from './providers/AuthProvider';
import { ConfigProvider } from './providers/ConfigProvider';

// O desde el index
import { AuthProvider, ConfigProvider } from './providers';
```

## 🚀 Ventajas de la Nueva Estructura

1. **Mejor Separación de Responsabilidades**: Cada tipo de archivo tiene su lugar
2. **Más Fácil de Navegar**: Estructura lógica y predecible
3. **Escalabilidad**: Fácil agregar nuevos módulos siguiendo el patrón
4. **Mantenibilidad**: Código más organizado y fácil de mantener
5. **Colaboración**: Los equipos pueden trabajar en diferentes módulos sin conflictos

## 🔍 Migraciones Completadas

✅ Todas las importaciones actualizadas
✅ Archivos index.js creados para exportaciones centralizadas
✅ Sin errores de TypeScript/ESLint relacionados con importaciones
✅ Estructura de carpetas limpia y organizada

## 📚 Próximos Pasos (Recomendaciones)

1. Considerar agregar `tsconfig.json` con path aliases para simplificar imports:
   ```json
   {
     "compilerOptions": {
       "paths": {
         "@api/*": ["src/api/*"],
         "@components/*": ["src/components/*"],
         "@hooks/*": ["src/hooks/*"],
         "@pages/*": ["src/pages/*"],
         "@utils/*": ["src/utils/*"]
       }
     }
   }
   ```

2. Agregar tests unitarios organizados en `__tests__` dentro de cada carpeta

3. Documentar componentes con JSDoc o Storybook

---

**Última actualización:** Enero 2026
**Reorganización completada por:** GitHub Copilot
