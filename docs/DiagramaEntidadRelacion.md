# 🏗️ Arquitectura de Datos - Synaptica Ecosystem

Este documento detalla el diseño de la base de datos de **Synaptica**, estructurado para garantizar escalabilidad, trazabilidad financiera y gestión integral del talento humano. El modelo está normalizado para soportar operaciones complejas de consultoría y automatización de procesos administrativos.

---

## 📂 Módulos de Datos

### 👥 1. Núcleo de Identidad y Talento (Human Capital)
*Gestiona la estructura organizacional y el acceso.*
- **USER**: Base de autenticación y RBAC (Admin, Manager, Consultor).
- **EMPLOYEE**: Perfil maestro del colaborador (salario base, cargo, departamento).
- **MANAGER**: Define la jerarquía de reporte y flujos de aprobación.
- **VACATION_REQUEST / DISABILITY**: Seguimiento de ausentismos y bienestar.

### 📊 2. Operación de Consultoría (PSA Core)
*Controla la ejecución de proyectos y el esfuerzo.*
- **PROJECT**: Entidad comercial (presupuesto, cliente, estado).
- **PROJECT_ASSIGNMENT**: Vinculación de consultores con roles específicos en proyectos.
- **ACTIVITY**: Registro granular de tiempos (Timesheets) y desviaciones.

### 💰 3. Nómina y Compliance (Finance & Legal)
*Automatiza el cumplimiento normativo colombiano.*
- **EXTRA_HOUR**: Registros de recargos calculados por el motor legal.
- **COMPENSATION_REQUEST**: Gestión de días de descanso compensatorios.
- **PAYROLL_ENTRY / PERIOD**: Consolidación de pagos y conceptos salariales.
- **EXTRA_HOURS_CONFIG**: Parámetros globales (multiplicadores, límites legales).

### 📢 4. Growth & Marketing (Commercial Layer)
*Métricas de atracción y posicionamiento.*
- **MARKETING_CAMPAIGN**: Iniciativas de captación y sus KPIs.
- **MARKETING_CHANNEL**: Canales de difusión (LinkedIn, Ads, Eventos).
- **MARKETING_CASE**: Repositorio de éxitos para preventa.
- **MARKETING_INVESTMENT**: Registro de gastos publicitarios.

### 🎯 5. Atracción de Talento (Selection Hub)
*Pipeline de reclutamiento.*
- **VACANCY**: Publicaciones de vacantes abiertas.
- **CANDIDATE**: Base de datos de talento externo.
- **JOB_APPLICATION**: Estado de los candidatos en el embudo.
- **INTERVIEW_FEEDBACK**: Evaluación cualitativa de prospectos.

---

## 🔗 Relaciones Clave (Mermaid ER)

```mermaid
erDiagram
    %% Core & Identity
    USER ||--|| EMPLOYEE : "es"
    MANAGER ||--o{ EMPLOYEE : "supervisa"
    EMPLOYEE ||--o{ VACATION_REQUEST : "solicita"
    
    %% Operations
    PROJECT ||--o{ PROJECT_ASSIGNMENT : "asigna"
    EMPLOYEE ||--o{ PROJECT_ASSIGNMENT : "participa en"
    PROJECT ||--o{ ACTIVITY : "registra en"
    EMPLOYEE ||--o{ ACTIVITY : "reporta"
    
    %% Marketing
    MARKETING_CHANNEL ||--o{ MARKETING_CAMPAIGN : "difunde"
    MARKETING_CAMPAIGN ||--o{ MARKETING_INVESTMENT : "requiere"
    
    %% Talent Acquisition
    VACANCY ||--o{ JOB_APPLICATION : "recibe"
    CANDIDATE ||--o{ JOB_APPLICATION : "aplica"
    JOB_APPLICATION ||--o{ INTERVIEW_FEEDBACK : "genera"
    
    %% Payroll
    EMPLOYEE ||--o{ PAYROLL_ENTRY : "recibe pago"
    PAYROLL_PERIOD ||--o{ PAYROLL_ENTRY : "contiene"
    PAYROLL_ENTRY ||--o{ PAYROLL_DETAIL : "desglosa"

    USER {
        long id PK
        string email
        string role
    }

    EMPLOYEE {
        long id PK
        string position
        double base_salary
    }

    PROJECT {
        long id PK
        string name
        double budget_hours
    }
    
    MARKETING_CAMPAIGN {
        long id PK
        string name
        string target_audience
    }

    VACANCY {
        long id PK
        string title
        string status
    }
```

---

## 🔒 Auditoría y Seguridad
- **AUDIT_LOG**: Registro inmutable de cambios críticos en entidades sensibles.
- **NOTIFICATION**: Sistema de alertas transversales (aprobaciones, cumpleaños, alertas de presupuesto).

---
*Ultima actualización: 2026-03-08*
