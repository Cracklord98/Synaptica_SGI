using System.Security.Claims;
using Synaptica.API.Dto;
using Synaptica.API.Model;
using Synaptica.API.Service.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Synaptica.API.Controller
{
    [Route("api/extra-hour")]
    [ApiController]
    public class ExtraHourController : ControllerBase
    {
        private readonly IExtraHourService _extraHourService;
        private readonly IEmployeeService _employeeService;
        private readonly IExtraHourCalculationService _calculationService;
        private readonly IEmailService _emailService;
        private readonly IExtraHoursConfigService _configService;

        public ExtraHourController(
            IExtraHourService extraHourService,
            IEmployeeService employeeService,
            IExtraHourCalculationService calculationService,
            IEmailService emailService,
            IExtraHoursConfigService configService)
        {
            _extraHourService = extraHourService;
            _employeeService = employeeService;
            _calculationService = calculationService;
            _emailService = emailService;
            _configService = configService;
        }

        [HttpPost("calculate")]
        public async Task<IActionResult> CalculateExtraHours([FromBody] ExtraHourCalculationRequest request)
        {
            if (request == null)
                return BadRequest(new { error = "Los datos de solicitud no pueden ser nulos" });

            try
            {
                // Si se proporciona el ID del empleado, calcular con montos
                if (request.EmployeeId.HasValue && request.EmployeeId.Value > 0)
                {
                    var employee = await _employeeService.GetByIdAsync(request.EmployeeId.Value);
                    if (employee != null && employee.salary.HasValue && employee.salary.Value > 0)
                    {
                        var calculationWithAmount = await _calculationService.CalculateExtraHoursWithAmountAsync(
                            request.Date,
                            request.StartTime,
                            request.EndTime,
                            employee.salary.Value);
                        return Ok(calculationWithAmount);
                    }
                }

                // Si no hay empleado o salario, calcular solo horas
                var calculation = await _calculationService.DetermineExtraHourTypeAsync(
                    request.Date,
                    request.StartTime,
                    request.EndTime);

                return Ok(calculation);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { error = ex.Message });
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error al calcular horas extra: {ex.Message}");
                return StatusCode(500, new { error = "Error interno del servidor" });
            }
        }

        [HttpGet("manager/employees-extra-hours")]
        [Authorize(Roles = "manager")]
        public async Task<IActionResult> GetEmployeesExtraHoursByManager([FromQuery] string? startDate = null, [FromQuery] string? endDate = null)
        {
            var managerId = User.Claims.FirstOrDefault(c => c.Type == "id")?.Value;
            if (string.IsNullOrEmpty(managerId))
            {
                return Unauthorized(new { error = "No se pudo obtener el ID del manager logueado." });
            }

            long managerIdLong = long.Parse(managerId);

            var employees = await _employeeService.GetEmployeesByManagerIdAsync(managerIdLong);
            if (employees == null || !employees.Any())
            {
                return Ok(new List<object>());
            }

            var result = new List<ExtraHourResponse>();

            foreach (var employee in employees)
            {
                var extraHours = await GetExtraHoursForEmployee(employee.id, startDate, endDate);
                result.AddRange(extraHours.Select(eh => MapToResponse(employee, eh)));
            }

            return Ok(result);
        }

        [HttpGet("id/{id}")]
        public async Task<IActionResult> GetExtraHoursById(long id)
        {
            var extraHours = await _extraHourService.FindExtraHoursByIdAsync(id);
            if (extraHours == null || !extraHours.Any())
                return Ok(new List<ExtraHourResponse>());

            // Obtener la información del empleado
            var employee = await _employeeService.GetByIdAsync(id);
            if (employee == null)
                return NotFound(new { error = "Empleado no encontrado" });

            var result = extraHours.Select(eh => MapToResponse(employee, eh)).ToList();
            return Ok(result);
        }

        [HttpGet("date-range-with-employee")]
        [Authorize]
        public async Task<IActionResult> GetExtraHoursByDateRangeWithEmployee(
            [FromQuery] string startDate,
            [FromQuery] string endDate)
        {
            if (string.IsNullOrEmpty(startDate) || string.IsNullOrEmpty(endDate))
                return BadRequest(new { error = "startDate y endDate son requeridos" });

            if (!DateTime.TryParse(startDate, out var start) || !DateTime.TryParse(endDate, out var end))
                return BadRequest(new { error = "Formato de fecha inválido. Use formato YYYY-MM-DD" });

            try
            {
                var extraHours = await _extraHourService.FindByDateRangeAsync(start, end);

                // Return empty array instead of 404 when no data found
                if (extraHours == null || !extraHours.Any())
                    return Ok(new List<ExtraHourResponse>());

                var result = new List<ExtraHourResponse>();

                foreach (var extraHour in extraHours)
                {
                    var employee = await _employeeService.GetByIdAsync(extraHour.id);
                    if (employee == null)
                        continue;

                    result.Add(MapToResponse(employee, extraHour));
                }

                return Ok(result);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error en GetExtraHoursByDateRangeWithEmployee: {ex.Message}");
                return StatusCode(500, new { error = "Error al obtener las horas extras", details = ex.Message });
            }
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> CreateExtraHour([FromBody] ExtraHour extraHour)
        {
            if (extraHour == null)
            {
                return BadRequest(new { error = "Datos de horas extra no pueden ser nulos" });
            }

            // Obtener ID del empleado desde el token
            var userId = User.Claims.FirstOrDefault(c => c.Type == "id")?.Value;
            var userRole = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.Role)?.Value;

            if (string.IsNullOrEmpty(userId))
            {
                return Unauthorized(new { error = "No se pudo obtener el ID del usuario logueado." });
            }

            long currentUserId = long.Parse(userId);
            long employeeId;

            if (userRole?.ToLower() == "superusuario")
            {
                var targetEmployeeExists = await _employeeService.EmployeeExistsAsync(extraHour.id);
                if (!targetEmployeeExists)
                {
                    return BadRequest(new { error = "El empleado no existe" });
                }
                employeeId = extraHour.id;
            }
            else
            {
                employeeId = currentUserId;
                var employee = await _employeeService.GetByIdAsync(currentUserId);
                if (employee == null || employee.manager_id == null)
                {
                    return BadRequest(new { error = "El empleado no tiene un manager asignado" });
                }

                if (extraHour.id > 0 && currentUserId != extraHour.id)
                {
                    return Forbid();
                }

                extraHour.id = employeeId;
            }

            if (extraHour.startTime == TimeSpan.Zero)
                return BadRequest(new { error = "Formato de startTime inválido" });

            if (extraHour.endTime == TimeSpan.Zero)
                return BadRequest(new { error = "Formato de endTime inválido" });

            extraHour.approved = false;
            extraHour.ApprovedByManagerId = null;

            // Realizar el cálculo automático en el backend
            try
            {
                // Obtener el empleado para calcular con salario
                var emp = await _employeeService.GetByIdAsync(employeeId);

                ExtraHourCalculation calculation;

                // Si el empleado tiene salario, calcular con montos
                if (emp != null && emp.salary.HasValue && emp.salary.Value > 0)
                {
                    calculation = await _calculationService.CalculateExtraHoursWithAmountAsync(
                        extraHour.date,
                        extraHour.startTime,
                        extraHour.endTime,
                        emp.salary.Value);
                }
                else
                {
                    calculation = await _calculationService.DetermineExtraHourTypeAsync(
                        extraHour.date,
                        extraHour.startTime,
                        extraHour.endTime);
                }

                // Actualizar los valores calculados
                extraHour.diurnal = calculation.diurnal;
                extraHour.nocturnal = calculation.nocturnal;
                extraHour.diurnalHoliday = calculation.diurnalHoliday;
                extraHour.nocturnalHoliday = calculation.nocturnalHoliday;
                extraHour.extraHours = calculation.extraHours;

                // Actualizar los montos calculados
                extraHour.diurnalAmount = calculation.diurnalAmount;
                extraHour.nocturnalAmount = calculation.nocturnalAmount;
                extraHour.diurnalHolidayAmount = calculation.diurnalHolidayAmount;
                extraHour.nocturnalHolidayAmount = calculation.nocturnalHolidayAmount;
                extraHour.totalAmount = calculation.totalAmount;

                var savedExtraHour = await _extraHourService.AddExtraHourAsync(extraHour);

                // Enviar correo al manager si existe
                await TrySendManagerNotificationEmail(emp, extraHour);

                return Created("", savedExtraHour);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error al guardar horas extra: {ex.Message}");
                return StatusCode(500, new { error = "Error interno del servidor" });
            }
        }

        [HttpGet]
        public async Task<IActionResult> GetAllExtraHours()
        {
            var extraHours = await _extraHourService.GetAllAsync();
            return Ok(extraHours);
        }

        [HttpPatch("{registry}/approve")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> ApproveExtraHour(long registry)
        {
            var extraHour = await _extraHourService.FindByRegistryAsync(registry);
            if (extraHour == null)
                return NotFound(new { error = "Registro de horas extra no encontrado" });

            // Obtener ID del manager desde el token
            var managerId = User.Claims.FirstOrDefault(c => c.Type == "id")?.Value;
            if (string.IsNullOrEmpty(managerId))
            {
                return Unauthorized(new { error = "No se pudo obtener el ID del manager logueado." });
            }

            long managerIdLong = long.Parse(managerId);

            extraHour.approved = true;
            extraHour.ApprovedByManagerId = managerIdLong;

            await _extraHourService.UpdateExtraHourAsync(extraHour);

            return Ok(extraHour);
        }

        [HttpPut("{registry}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> UpdateExtraHour(long registry, [FromBody] UpdateExtraHourRequest request)
        {
            var existingExtraHour = await _extraHourService.FindByRegistryAsync(registry);
            if (existingExtraHour == null)
                return NotFound(new { error = "Registro de horas extra no encontrado" });

            existingExtraHour.diurnal = request.Diurnal;
            existingExtraHour.nocturnal = request.Nocturnal;
            existingExtraHour.diurnalHoliday = request.DiurnalHoliday;
            existingExtraHour.nocturnalHoliday = request.NocturnalHoliday;
            existingExtraHour.extraHours = request.Diurnal +
                                           request.Nocturnal +
                                           request.DiurnalHoliday +
                                           request.NocturnalHoliday;
            existingExtraHour.date = request.Date;
            existingExtraHour.observations = request.Observations;

            // Recalcular montos monetarios en base al salario del empleado y el divisor legal dinámico de 2026
            try
            {
                var employee = await _employeeService.GetByIdAsync(existingExtraHour.id);
                if (employee != null && employee.salary.HasValue && employee.salary.Value > 0)
                {
                    var config = await _configService.GetConfigAsync();
                    if (config != null)
                    {
                        // Divisor dinámico por Ley 2101 de 2021 (Transición de 44h a 42h en Julio 15, 2026)
                        double divisor = (request.Date >= new DateTime(2026, 7, 15)) ? 210 : 220;
                        double hourlyRate = employee.salary.Value / divisor;

                        existingExtraHour.diurnalAmount = Math.Round(request.Diurnal * hourlyRate * config.diurnalMultiplier, 2);
                        existingExtraHour.nocturnalAmount = Math.Round(request.Nocturnal * hourlyRate * config.nocturnalMultiplier, 2);
                        existingExtraHour.diurnalHolidayAmount = Math.Round(request.DiurnalHoliday * hourlyRate * config.diurnalHolidayMultiplier, 2);
                        existingExtraHour.nocturnalHolidayAmount = Math.Round(request.NocturnalHoliday * hourlyRate * config.nocturnalHolidayMultiplier, 2);

                        existingExtraHour.totalAmount = Math.Round(
                            existingExtraHour.diurnalAmount +
                            existingExtraHour.nocturnalAmount +
                            existingExtraHour.diurnalHolidayAmount +
                            existingExtraHour.nocturnalHolidayAmount, 2);
                    }
                }
                else
                {
                    existingExtraHour.diurnalAmount = 0;
                    existingExtraHour.nocturnalAmount = 0;
                    existingExtraHour.diurnalHolidayAmount = 0;
                    existingExtraHour.nocturnalHolidayAmount = 0;
                    existingExtraHour.totalAmount = 0;
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error al recalcular montos de horas extra en la edición: {ex.Message}");
                // Continuamos para guardar el registro de horas físicas aunque falle el recálculo
            }

            await _extraHourService.UpdateExtraHourAsync(existingExtraHour);
            return Ok(existingExtraHour);
        }

        [HttpDelete("{registry}")]
        [Authorize(Roles = "manager, superusuario")]
        public async Task<IActionResult> DeleteExtraHour(long registry)
        {
            var deleted = await _extraHourService.DeleteExtraHourByRegistryAsync(registry);
            if (!deleted)
                return NotFound(new { error = "Registro de horas extra no encontrado" });

            return Ok(new { message = "Registro eliminado exitosamente" });
        }

        [HttpGet("all-employees-extra-hours")]
        [Authorize(Roles = "superusuario")]
        public async Task<IActionResult> GetAllEmployeesExtraHours([FromQuery] string? startDate = null, [FromQuery] string? endDate = null)
        {
            var result = new List<ExtraHourResponse>();
            var allEmployees = await _employeeService.GetAllAsync();

            foreach (var employee in allEmployees)
            {
                var extraHours = await GetExtraHoursForEmployee(employee.id, startDate, endDate);
                result.AddRange(extraHours.Select(eh => MapToResponse(employee, eh)));
            }

            return Ok(result);
        }

        // ========================
        // Private Helper Methods
        // ========================

        /// <summary>
        /// Maps an Employee and ExtraHour to an ExtraHourResponse DTO.
        /// Eliminates the 4x duplicated inline anonymous object mapping.
        /// </summary>
        private static ExtraHourResponse MapToResponse(Employee employee, ExtraHour extraHour)
        {
            return new ExtraHourResponse
            {
                Id = employee.id,
                Name = employee.name,
                Position = employee.position,
                Salary = employee.salary,
                Manager = new ManagerInfo { Name = employee.manager?.manager_name ?? "Sin asignar" },
                Registry = extraHour.registry,
                Diurnal = extraHour.diurnal,
                Nocturnal = extraHour.nocturnal,
                DiurnalHoliday = extraHour.diurnalHoliday,
                NocturnalHoliday = extraHour.nocturnalHoliday,
                ExtraHours = extraHour.extraHours,
                DiurnalAmount = extraHour.diurnalAmount,
                NocturnalAmount = extraHour.nocturnalAmount,
                DiurnalHolidayAmount = extraHour.diurnalHolidayAmount,
                NocturnalHolidayAmount = extraHour.nocturnalHolidayAmount,
                TotalAmount = extraHour.totalAmount,
                Date = extraHour.date.ToString("yyyy-MM-dd"),
                StartTime = extraHour.startTime,
                EndTime = extraHour.endTime,
                Approved = extraHour.approved,
                ApprovedByManagerId = extraHour.ApprovedByManagerId,
                ApprovedByManagerName = extraHour.ApprovedByManager?.manager_name ?? "No aprobado",
                Observations = extraHour.observations
            };
        }

        /// <summary>
        /// Gets extra hours for an employee with optional date range filtering.
        /// </summary>
        private async Task<IEnumerable<ExtraHour>> GetExtraHoursForEmployee(long employeeId, string? startDate, string? endDate)
        {
            if (!string.IsNullOrEmpty(startDate) && !string.IsNullOrEmpty(endDate) &&
                DateTime.TryParse(startDate, out var start) && DateTime.TryParse(endDate, out var end))
            {
                return await _extraHourService.FindExtraHoursByIdAndDateRangeAsync(employeeId, start, end);
            }

            return await _extraHourService.FindExtraHoursByIdAsync(employeeId);
        }

        /// <summary>
        /// Attempts to send a notification email to the manager when extra hours are registered.
        /// Fails silently to not block the main operation.
        /// </summary>
        private async Task TrySendManagerNotificationEmail(Employee? employee, ExtraHour extraHour)
        {
            if (employee == null || employee.manager_id == null)
                return;

            var managerEmail = employee.manager?.User?.email;
            if (string.IsNullOrEmpty(managerEmail))
                return;

            var emailSubject = $"Nuevo Registro de Horas Extra - {employee.name}";
            var emailBody = $@"
                <html>
                <body>
                    <h2>Registro de Horas Extra</h2>
                    <p><strong>Empleado:</strong> {employee.name}</p>
                    <p><strong>Fecha:</strong> {extraHour.date:yyyy-MM-dd}</p>
                    <p><strong>Hora de Inicio:</strong> {extraHour.startTime}</p>
                    <p><strong>Hora de Fin:</strong> {extraHour.endTime}</p>
                    <p><strong>Total Horas Extra:</strong> {extraHour.extraHours}</p>
                    <p><strong>Horas Diurnas:</strong> {extraHour.diurnal}</p>
                    <p><strong>Horas Nocturnas:</strong> {extraHour.nocturnal}</p>
                    <p><strong>Horas Diurnas Festivas:</strong> {extraHour.diurnalHoliday}</p>
                    <p><strong>Horas Nocturnas Festivas:</strong> {extraHour.nocturnalHoliday}</p>
                    <p><strong>Observaciones:</strong> {extraHour.observations}</p>
                    <br/>
                    <p>Por favor, revise y apruebe las horas extra registradas.</p>
                </body>
                </html>";

            try
            {
                await _emailService.SendEmailAsync(managerEmail, emailSubject, emailBody);
            }
            catch (Exception ex)
            {
                // Log but don't fail the main operation
                Console.WriteLine($"Error enviando correo: {ex.Message}");
            }
        }
    }
}
