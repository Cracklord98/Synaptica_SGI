# Modelo de Datos Strategico - Synaptica Operations Hub

Este documento detalla la arquitectura de datos de **Synaptica**, una solución de **Professional Services Automation (PSA)** diseñada para escalar las operaciones de consultoría de datos. El modelo ha sido estructurado para garantizar la trazabilidad total de la rentabilidad por proyecto, la eficiencia del talento y el cumplimiento normativo.

---

## 🏗 Arquitectura de Entidades

### 👥 Núcleo de Talento y Jerarquía
- **USER**: La base de la identidad digital. Gestiona credenciales, roles de acceso (RBAC) y perfiles únicos.
- **EMPLOYEE**: Perfil profesional extendido. Almacena data crítica como posición corporativa y base salarial para cálculos de rentabilidad.
- **MANAGER**: Define la estructura de liderazgo. Actúa como el puente de aprobación para procesos operativos y administrativos.

### 📊 Gestión de Proyectos (Core Business)
- **PROJECT**: Representa el compromiso con el cliente. Controla presupuestos (`budget_hours`), cronogramas y estados de salud del proyecto.
- **PROJECT_ASSIGNMENT**: El tejido que une al talento con la estrategia. Define qué consultor trabaja en qué proyecto, bajo qué rol y en qué periodo de tiempo.

### ⏱ Operación y Productividad (Execution Layer)
- **ACTIVITY**: La unidad mínima de trabajo. Captura el esfuerzo diario (Timesheets), categorizando el tiempo entre proyectos externos, formación interna y soporte técnico. Permite el análisis de desviación entre horas estimadas y reales.
- **EXTRA_HOUR**: Sistema de gestión de tiempos excedentes. Integra un motor de cálculo legal que transforma horas brutas en valores ponderados según la normativa laboral colombiana.
- **COMPENSATION_REQUEST**: Módulo de balance vida-trabajo. Permite la redención de tiempo laborado en días de descanso, gestionando el flujo completo de solicitud y aprobación.

### ⚙ Configuración y Reglas de Negocio
- **EXTRA_HOURS_CONFIG**: El cerebro paramétrico del sistema. Define los límites de seguridad, multiplicadores legales y franjas horarias operativas globales.

---

## 🔗 Relaciones Estratégicas

1. **Visibilidad de Proyecto**: Un `PROJECT` centraliza múltiples `ACTIVITY` y `PROJECT_ASSIGNMENT`, permitiendo auditar el consumo del presupuesto en tiempo real.
2. **Supervisión Directa**: Un `MANAGER` tiene visibilidad sobre los `EMPLOYEE` a su cargo, siendo el autorizador final de sus reportes de `EXTRA_HOUR` y `COMPENSATION_REQUEST`.
3. **Productividad del Consultor**: Un `EMPLOYEE` genera un historial de `ACTIVITY` que alimenta directamente los dashboards de eficiencia y los reportes de facturación.

---

## 📝 Diagrama ER (Mermaid)

```mermaid
erDiagram
    USER ||--|| MANAGER : "define identidad de"
    USER ||--|| EMPLOYEE : "define identidad de"
    MANAGER ||--o{ EMPLOYEE : "lidera equipo de"
    
    PROJECT ||--o{ PROJECT_ASSIGNMENT : "requiere"
    EMPLOYEE ||--o{ PROJECT_ASSIGNMENT : "es asignado a"
    
    PROJECT ||--o{ ACTIVITY : "consume tiempo en"
    EMPLOYEE ||--o{ ACTIVITY : "reporta esfuerzo en"
    
    EMPLOYEE ||--o{ EXTRA_HOUR : "genera registros de"
    MANAGER ||--o{ EXTRA_HOUR : "valida y aprueba"
    
    EMPLOYEE ||--o{ COMPENSATION_REQUEST : "solicita"
    MANAGER ||--o{ COMPENSATION_REQUEST : "gestiona"
    
    EXTRA_HOURS_CONFIG ||..o{ EXTRA_HOUR : "parametriza motor de"

    USER {
        long id PK "Identificador único"
        string email "Correo corporativo"
        string username "ID de acceso"
        string role "Admin, Manager, Consultor"
    }

    PROJECT {
        long id PK
        string name "Nombre del proyecto"
        string client_name "Nombre del cliente"
        string status "Active, Completed, OnHold"
        double budget_hours "Presupuesto de horas"
    }

    ACTIVITY {
        long id PK
        long project_id FK "Enlace a proyecto"
        long employee_id FK "Enlace a consultor"
        string activity_type "Project, Training, Support"
        double estimated_hours "Esfuerzo planificado"
        double actual_hours "Esfuerzo real ejecutado"
    }

    EXTRA_HOUR {
        int registry PK
        long employee_id FK
        datetime date "Fecha del reporte"
        double total_hours "Horas trabajadas"
        boolean approved "Estado de validación"
    }
```
