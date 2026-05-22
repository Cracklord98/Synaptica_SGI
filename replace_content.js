const fs = require('fs');

const path = 'C:\\Users\\pipet\\Documents\\Synaptica.NET\\Frontend\\src\\pages\\departments\\Settings\\ExtraHoursSettingsPage.jsx';
let content = fs.readFileSync(path, 'utf8');

const updatedText = `En Colombia, el pago de las horas extra está regulado por el Código Sustantivo del Trabajo. Conforme a las actualizaciones normativas para 2026 (Ley 2101 de 2021), la jornada máxima laboral se reduce a 42 horas semanales.

1. **Jornada Ordinaria de Trabajo:**  
   - Máximo semanal: 42 horas (a partir de 2026).
   - Jornada Diurna: De 6:00 a.m. a 9:00 p.m.  
   - Jornada Nocturna: De 9:00 p.m. a 6:00 a.m.  

2. **Recargos por Horas Extra:**  
   - Horas Extra Diurnas: Se pagan con un recargo del 25% sobre el valor de la hora ordinaria.  
   - Horas Extra Nocturnas: Se pagan con un recargo del 75% sobre el valor de la hora ordinaria.  

3. **Recargos en Días Festivos o Dominicales:**  
   - Trabajo en Domingo/Festivo Diurno: Recargo del 75% sobre la hora ordinaria.  
   - Horas Extra Domingo/Festivo Diurno: Recargo del 100% sobre la hora ordinaria.  
   - Trabajo en Domingo/Festivo Nocturno: Recargo del 110% sobre la hora ordinaria.  
   - Horas Extra Domingo/Festivo Nocturno: Recargo del 150% sobre la hora ordinaria.  

4. **Limitaciones:**  
   - El máximo de horas extra permitido sigue siendo de 2 horas diarias y 12 horas semanales.  

5. **Cálculo (Actualización 2026):**  
   - Con la jornada de 42 horas, el divisor para calcular la hora ordinaria pasa de 240 a 210 (según el concepto unificado general).  
   - Ejemplo: Trabajador con SMMLV 2026 (aprox. 1.500.000 COP) y una hora extra diurna:  
     - Valor hora ordinaria: 1.500.000 / 210 = 7.142 COP  
     - Valor hora extra diurna: 7.142 * 1.25 = 8.928 COP  

6. **Normativa Especial:**  
   - Empleados de dirección, confianza y manejo pueden estar excluidos del pago de horas extra, pero sujetos a límites razonables.`;

content = content.replace(/En Colombia, el pago de las horas extra está regulado por el Código[\s\S]*?Algunas categorías de empleados, como los de dirección, confianza y manejo, pueden estar excluidos del pago de horas extra\./, updatedText);

fs.writeFileSync(path, content, 'utf8');
console.log('Frontend text updated successfully.');
