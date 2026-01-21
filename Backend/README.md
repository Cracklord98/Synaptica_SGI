# ⚙️ Synaptica One - Core Engine (API)

Este es el motor central de **Synaptica One**, una API robusta construida sobre **.NET 8** que orquesta la inteligencia operacional de la firma. Implementa una arquitectura escalable para la gestión de servicios profesionales y automatización de procesos.

## 🚀 Capacidades del Motor

- **Framework**: .NET 8 Web API con C# 12.
- **Persistencia**: Entity Framework Core 9 con compatibilidad total para **PostgreSQL**.
- **Seguridad**: Autenticación y Autorización basada en **JWT (JSON Web Tokens)** con políticas RBAC (Role-Based Access Control).
- **Criptografía**: Protección de credenciales mediante hashing **BCrypt**.
- **Documentación**: Contrato de API vivo mediante **Swagger (OpenAPI 3.1)**.

## 📁 Estructura del Proyecto

- `Controller/`: Endpoints RESTful para Proyectos, Actividades, Talento y Cumplimiento.
- `Data/`: Contexto de base de datos y configuraciones de EF Core.
- `Model/`: Entidades del dominio (Entities) que reflejan el modelo de negocio PSA.
- `Dto/`: Objetos de Transferencia de Datos para comunicación eficiente desacoplada del modelo.
- `Service/`: Lógica de negocio encapsulada por módulos.
- `Middleware/`: Interceptores para manejo de excepciones, logs y validación de seguridad.

## 🛠 Configuración Rápida

1. **Base de Datos**: Asegúrate de tener una instancia de PostgreSQL activa.
2. **Variables**: Configura el connection string en `appsettings.json`.
3. **Migraciones**:
   ```bash
   dotnet ef database update
   ```
4. **Ejecución**:
   ```bash
   dotnet run
   ```

## 📊 Módulos API Principales

| Módulo | Responsabilidad |
| :--- | :--- |
| **Project Hub** | Orquestación de proyectos y presupuestos. |
| **Activity Matrix** | Gestión de Timesheets y reportes de esfuerzo. |
| **Compliance Engine** | Reglas legales para horas extra y compensatorios. |
| **Identity Center** | Gestión de usuarios, roles y perfiles. |
