# 📜 Certificación de Cumplimiento Legal: Reforma Laboral Colombia 2026

Este informe técnico certifica que la plataforma **Synaptica ONE** cumple rigurosamente con los lineamientos, límites y cambios estipulados por la legislación laboral colombiana para el año **2026**, específicamente bajo la transición de la **Ley 2101 de 2021** (reducción de jornada) y los preceptos aprobados de la **Reforma Laboral**.

---

## 📋 Lista de Verificación (Checklist) de Normativas 2026

| Normativa Legal | Estado | Detalle Técnico | Archivos Involucrados |
| :--- | :---: | :--- | :--- |
| **Inicio de Jornada Nocturna (19:00)** |  **IMPLEMENTADO** | El umbral diurno finaliza automáticamente a las **19:00:00** (en lugar de las 21:00 de la ley anterior), clasificando y pagando como recargo nocturno cualquier hora suplementaria después de este límite. | `initial.sql`, `calculations.js`, `ExtraHourCalculationService.cs` |
| **Divisor de Jornada Dinámico (210/220)** |  **IMPLEMENTADO** | Se aplica dinámicamente un divisor de **210** para registros a partir del **15 de julio de 2026** (jornada de 42h/semana) y **220** para registros previos (jornada de 44h/semana), incrementando el valor de la hora ordinaria del empleado de forma justa. | `ExtraHourCalculationService.cs`, `calculations.js` |
| **Aumento de Recargos Festivos (2.15x / 2.65x)** |  **IMPLEMENTADO** | Se actualizaron los multiplicadores para reflejar el incremento legal: recargo festivo diurno sube a **2.15x** (+90% sobre hora ordinaria) y nocturno a **2.65x** (+90% festivo + 75% nocturno). | `initial.sql`, `calculations.js`, `ExtraHoursSettings.jsx` |
| **Límite Suplementario Diario (Máx. 2h)** |  **IMPLEMENTADO** | Sistema de auditoría en tiempo real que suma las horas extras diarias del consultor y activa alertas neón visuales si supera el límite legal diario de 2 horas. | `ReportInfo.jsx`, `ReportInfo.scss` |
| **Límite Suplementario Semanal (Máx. 12h)** |  **IMPLEMENTADO** | Control de alertas semanales en la vista de reportes que calcula la sumatoria por semana calendario de cada empleado, arrojando una alerta crítica si excede las 12 horas reglamentarias. | `ReportInfo.jsx`, `ReportInfo.scss` |
| **Transparencia & Tooltips de Cumplimiento** |  **IMPLEMENTADO** | Adición de tooltips interactivos explicativos en cada badge de alerta para notificar y educar tanto a los managers como a los consultores sobre la norma de trabajo suplementario infringida. | `ReportInfo.jsx` |

---

## ⚖️ Fundamento Legal Aplicado

### 1. Cambio de Límite Nocturno (19:00)
De acuerdo a las directrices de la reforma laboral, el recargo nocturno (adicional del 35% sobre la hora ordinaria) entra en vigencia a partir de las **7:00 PM (19:00h)**. El software separa automáticamente los registros de horas en franjas diurnas y nocturnas según la configuración guardada en base de datos.

### 2. Divisor Laboral de 210 Horas (Julio 2026)
Según la **Ley 2101 de 2021**, la reducción de la jornada laboral de 48 horas semanales a 42 horas se realiza de manera gradual:
- Julio 2023: Reducción a 47 horas.
- Julio 2024: Reducción a 46 horas.
- Julio 2025: Reducción a 44 horas (divisor **220**).
- **Julio 2026:** Reducción a **42 horas** (divisor **210**).
El cálculo automático del backend y frontend detecta la fecha del registro laboral para determinar si la tasa del valor hora ordinario se calcula dividiendo el salario mensual por `220` o por `210`. Esto previene multas ante el Ministerio de Trabajo por pagos erróneos de horas suplementarias.

### 3. Incremento del Recargo por Trabajo en Día de Descanso Obligatorio (Dominical y Festivo)
La reforma laboral establece que el recargo por trabajo dominical o festivo pasa de manera progresiva a remunerarse con un **90%** sobre el salario ordinario en el año 2026 (en comparación con el 75% tradicional).
- Multiplicador Dominical/Festivo Diurno = `1.0 (hora ordinaria) + 0.25 (extra diurna) + 0.90 (recargo dominical/festivo)` = **2.15x**.
- Multiplicador Dominical/Festivo Nocturno = `1.0 (hora ordinaria) + 0.75 (extra nocturna) + 0.90 (recargo dominical/festivo)` = **2.65x**.
El sistema parametriza estos multiplicadores dinámicamente y permite que se puedan editar libremente desde el panel de control de administración.

---

## 📌 Conclusión
Se certifica que la versión actual de **Synaptica ONE** se encuentra en **pleno cumplimiento** de los estándares y límites legales colombianos que regirán en el año **2026**, garantizando auditorías de tiempo precisas y visualización de impactos financieros instantáneos para el equipo directivo.
