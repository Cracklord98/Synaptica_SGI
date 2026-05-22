using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Synaptica.API.Model;
using Synaptica.API.Service.Interfaces;

namespace Synaptica.API.Controller
{
    [Route("api/evaluations")]
    [ApiController]
    public class PerformanceEvaluationController : ControllerBase
    {
        private readonly IPerformanceEvaluationService _performanceEvaluationService;

        public PerformanceEvaluationController(IPerformanceEvaluationService performanceEvaluationService)
        {
            _performanceEvaluationService = performanceEvaluationService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var evaluations = await _performanceEvaluationService.GetAllAsync();
                return Ok(evaluations);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"Error al obtener las evaluaciones: {ex.Message}" });
            }
        }

        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetByEmployeeId(long employeeId)
        {
            try
            {
                var evaluations = await _performanceEvaluationService.GetByEmployeeIdAsync(employeeId);
                return Ok(evaluations);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"Error al obtener las evaluaciones del empleado: {ex.Message}" });
            }
        }

        [HttpGet("employee/{employeeId}/latest")]
        public async Task<IActionResult> GetLatestByEmployeeId(long employeeId)
        {
            try
            {
                var evaluation = await _performanceEvaluationService.GetLatestByEmployeeIdAsync(employeeId);
                if (evaluation == null)
                {
                    return NotFound(new { message = "El empleado no cuenta con evaluaciones previas registrados." });
                }
                return Ok(evaluation);
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"Error al obtener la última evaluación: {ex.Message}" });
            }
        }

        [HttpPost]
        public async Task<IActionResult> Save([FromBody] PerformanceEvaluation evaluation)
        {
            try
            {
                if (evaluation == null)
                {
                    return BadRequest(new { error = "El cuerpo de la solicitud no puede estar vacío." });
                }

                // If EvaluatorId is not set, default to a general system admin/manager ID (e.g. 1)
                if (evaluation.EvaluatorId <= 0)
                {
                    evaluation.EvaluatorId = 1;
                }

                var savedEvaluation = await _performanceEvaluationService.SaveEvaluationAsync(evaluation);
                return Ok(new
                {
                    message = "Evaluación guardada exitosamente.",
                    evaluation = savedEvaluation
                });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { error = ex.Message });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"Error al guardar la evaluación: {ex.Message}" });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            try
            {
                await _performanceEvaluationService.DeleteEvaluationAsync(id);
                return Ok(new { message = "Evaluación eliminada exitosamente." });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { error = ex.Message });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = $"Error al eliminar la evaluación: {ex.Message}" });
            }
        }
    }
}
