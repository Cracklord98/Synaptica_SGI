using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ExtraHours.API.Model;
using ExtraHours.API.Service.Interface;

namespace ExtraHours.API.Controller
{
    [ApiController]
    [Route("api/vacations")]
    [Authorize]
    public class VacationController : ControllerBase
    {
        private readonly IVacationService _vacationService;

        public VacationController(IVacationService vacationService)
        {
            _vacationService = vacationService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllVacations()
        {
            try
            {
                var vacations = await _vacationService.GetAllVacationsAsync();
                return Ok(vacations);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener vacaciones", error = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetVacationById(long id)
        {
            try
            {
                var vacation = await _vacationService.GetVacationByIdAsync(id);
                if (vacation == null)
                {
                    return NotFound(new { message = $"Solicitud de vacaciones con ID {id} no encontrada" });
                }
                return Ok(vacation);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener solicitud de vacaciones", error = ex.Message });
            }
        }

        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetVacationsByEmployee(long employeeId)
        {
            try
            {
                var vacations = await _vacationService.GetVacationsByEmployeeIdAsync(employeeId);
                return Ok(vacations);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener vacaciones del empleado", error = ex.Message });
            }
        }

        [HttpGet("balance/{employeeId}")]
        public async Task<IActionResult> GetVacationBalance(long employeeId)
        {
            try
            {
                var balance = await _vacationService.GetVacationBalanceAsync(employeeId);
                return Ok(balance);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener balance de vacaciones", error = ex.Message });
            }
        }

        [HttpGet("pending-approvals")]
        public async Task<IActionResult> GetPendingApprovals()
        {
            try
            {
                var pendingVacations = await _vacationService.GetPendingApprovalsAsync();
                return Ok(pendingVacations);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener solicitudes pendientes", error = ex.Message });
            }
        }

        [HttpGet("calendar")]
        public async Task<IActionResult> GetCalendarView()
        {
            try
            {
                var calendarVacations = await _vacationService.GetCalendarViewAsync();
                return Ok(calendarVacations);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener calendario", error = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> CreateVacationRequest([FromBody] VacationRequest vacationRequest)
        {
            try
            {
                var created = await _vacationService.CreateVacationRequestAsync(vacationRequest);
                return CreatedAtAction(nameof(GetVacationById), new { id = created.Id }, created);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al crear solicitud de vacaciones", error = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateVacationRequest(long id, [FromBody] VacationRequest vacationRequest)
        {
            try
            {
                var updated = await _vacationService.UpdateVacationRequestAsync(id, vacationRequest);
                return Ok(updated);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al actualizar solicitud de vacaciones", error = ex.Message });
            }
        }

        [HttpPost("{id}/approve")]
        public async Task<IActionResult> ApproveVacation(long id, [FromBody] ApprovalRequest request)
        {
            try
            {
                var approved = await _vacationService.ApproveVacationAsync(id, request.ApprovedBy);
                return Ok(new { message = "Solicitud de vacaciones aprobada exitosamente" });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al aprobar solicitud de vacaciones", error = ex.Message });
            }
        }

        [HttpPost("{id}/reject")]
        public async Task<IActionResult> RejectVacation(long id, [FromBody] RejectionRequest request)
        {
            try
            {
                var rejected = await _vacationService.RejectVacationAsync(id, request.RejectedBy, request.Reason);
                return Ok(new { message = "Solicitud de vacaciones rechazada exitosamente" });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al rechazar solicitud de vacaciones", error = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteVacationRequest(long id)
        {
            try
            {
                var deleted = await _vacationService.DeleteVacationRequestAsync(id);
                return Ok(new { message = "Solicitud de vacaciones eliminada exitosamente" });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al eliminar solicitud de vacaciones", error = ex.Message });
            }
        }

        // DTOs for request bodies
        public class ApprovalRequest
        {
            public long ApprovedBy { get; set; }
        }

        public class RejectionRequest
        {
            public long RejectedBy { get; set; }
            public string Reason { get; set; } = string.Empty;
        }
    }
}
