const fs = require('fs');

const path = 'C:\\Users\\pipet\\Documents\\Synaptica.NET\\Backend\\Service\\Implementations\\ExtraHourCalculationService.cs';
let content = fs.readFileSync(path, 'utf8');

const updated = `        public async Task<ExtraHourCalculation> CalculateExtraHoursWithAmountAsync(DateTime date, TimeSpan startTime, TimeSpan endTime, double employeeSalary)
        {
            var config = await _configService.GetConfigAsync();
            if (config == null) throw new InvalidOperationException("La configuración no está disponible.");

            var calculation = await DetermineExtraHourTypeAsync(date, startTime, endTime);

            // Calcular valor de hora base para 2026 (salario mensual / 210 horas laborales mensuales por jornada de 42h)
            double hourlyRate = employeeSalary / 210;

            // Calcular montos por tipo de hora extra usando multiplicadores de la configuración
            calculation.diurnalAmount = Math.Round(calculation.diurnal * hourlyRate * config.diurnalMultiplier, 2);
            calculation.nocturnalAmount = Math.Round(calculation.nocturnal * hourlyRate * config.nocturnalMultiplier, 2);
            calculation.diurnalHolidayAmount = Math.Round(calculation.diurnalHoliday * hourlyRate * config.diurnalHolidayMultiplier, 2);
            calculation.nocturnalHolidayAmount = Math.Round(calculation.nocturnalHoliday * hourlyRate * config.nocturnalHolidayMultiplier, 2);

            calculation.totalAmount = Math.Round(
                calculation.diurnalAmount +
                calculation.nocturnalAmount +
                calculation.diurnalHolidayAmount +
                calculation.nocturnalHolidayAmount, 2);

            return calculation;
        }`;

content = content.replace(/public async Task<ExtraHourCalculation> CalculateExtraHoursWithAmountAsync[\s\S]*?return calculation;\s*}/, updated);

fs.writeFileSync(path, content, 'utf8');
console.log('Backend code updated successfully.');
