using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ExtraHours.API.Model;
using ExtraHours.API.Service.Interface;

namespace ExtraHours.API.Controller
{
    [ApiController]
    [Route("api/disabilities")]
    [Authorize]
    public class DisabilityController : ControllerBase
    {
        private readonly IDisabilityService _disabilityService;

        public DisabilityController(IDisabilityService disabilityService)
        {
            _disabilityService = disabilityService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllDisabilities()
        {
            try
            {
                var disabilities = await _disabilityService.GetAllDisabilitiesAsync();
                return Ok(disabilities);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener incapacidades", error = ex.Message });
            }
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetDisabilityById(long id)
        {
            try
            {
                var disability = await _disabilityService.GetDisabilityByIdAsync(id);
                if (disability == null)
                {
                    return NotFound(new { message = $"Incapacidad con ID {id} no encontrada" });
                }
                return Ok(disability);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener incapacidad", error = ex.Message });
            }
        }

        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetDisabilitiesByEmployee(long employeeId)
        {
            try
            {
                var disabilities = await _disabilityService.GetDisabilitiesByEmployeeIdAsync(employeeId);
                return Ok(disabilities);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener incapacidades del empleado", error = ex.Message });
            }
        }

        [HttpGet("status/{status}")]
        public async Task<IActionResult> GetDisabilitiesByStatus(string status)
        {
            try
            {
                var disabilities = await _disabilityService.GetDisabilitiesByStatusAsync(status);
                return Ok(disabilities);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener incapacidades por estado", error = ex.Message });
            }
        }

        [HttpGet("stats")]
        public async Task<IActionResult> GetStats()
        {
            try
            {
                var stats = await _disabilityService.GetStatsAsync();
                return Ok(stats);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al obtener estadísticas", error = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> CreateDisability([FromBody] Disability disability)
        {
            try
            {
                var created = await _disabilityService.CreateDisabilityAsync(disability);
                return CreatedAtAction(nameof(GetDisabilityById), new { id = created.Id }, created);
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
                return StatusCode(500, new { message = "Error al crear incapacidad", error = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateDisability(long id, [FromBody] Disability disability)
        {
            try
            {
                var updated = await _disabilityService.UpdateDisabilityAsync(id, disability);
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
                return StatusCode(500, new { message = "Error al actualizar incapacidad", error = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteDisability(long id)
        {
            try
            {
                var deleted = await _disabilityService.DeleteDisabilityAsync(id);
                return Ok(new { message = "Incapacidad eliminada exitosamente" });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error al eliminar incapacidad", error = ex.Message });
            }
        }
    }
}
