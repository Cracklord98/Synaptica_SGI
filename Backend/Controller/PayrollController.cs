using ExtraHours.API.Data;
using ExtraHours.API.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ExtraHours.API.Controller
{
    [Route("api/payroll")]
    [ApiController]
    [Authorize]
    public class PayrollController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PayrollController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("stats")]
        public async Task<IActionResult> GetStats()
        {
            var totalEmployees = await _context.employees.CountAsync();
            var pendingExtraHours = await _context.extraHours.CountAsync(eh => !eh.approved);
            
            // Simulación de otros datos para el dashboard
            return Ok(new
            {
                totalEmployees,
                pendingExtraHours,
                activePeriods = await _context.payrollPeriods.CountAsync(p => !p.IsClosed),
                conceptsCount = await _context.payrollConcepts.CountAsync()
            });
        }

        [HttpGet("periods")]
        public async Task<IActionResult> GetPeriods()
        {
            return Ok(await _context.payrollPeriods.ToListAsync());
        }

        [HttpGet("concepts")]
        public async Task<IActionResult> GetConcepts()
        {
            return Ok(await _context.payrollConcepts.ToListAsync());
        }
    }
}
