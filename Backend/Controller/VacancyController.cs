using Synaptica.API.Data;
using Synaptica.API.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Synaptica.API.Controller
{
    [Route("api/hr/vacancies")]
    [ApiController]
    [Authorize]
    public class VacancyController : ControllerBase
    {
        private readonly AppDbContext _context;

        public VacancyController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var vacancies = await _context.Vacancies
                .OrderByDescending(v => v.CreatedAt)
                .ToListAsync();

            // Enrich with candidate count per vacancy
            var candidateCounts = await _context.JobApplications
                .Where(a => a.VacancyId != 0)
                .GroupBy(a => a.VacancyId)
                .Select(g => new { VacancyId = g.Key, Count = g.Count() })
                .ToListAsync();

            var countDict = candidateCounts.ToDictionary(x => x.VacancyId, x => x.Count);

            var result = vacancies.Select(v => new
            {
                v.Id, v.Title, v.Department, v.Location, v.Type,
                v.SalaryMin, v.SalaryMax, v.Status, v.Priority, v.CreatedAt,
                v.Description, v.Requirements, v.Responsibilities, v.Benefits,
                v.Skills, v.ExperienceYears, v.EducationLevel,
                Applicants = countDict.ContainsKey(v.Id) ? countDict[v.Id] : 0
            });

            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var vacancy = await _context.Vacancies.FindAsync(id);
            if (vacancy == null) return NotFound();

            var applications = await _context.JobApplications
                .Include(a => a.Candidate)
                .Where(a => a.VacancyId == id)
                .OrderByDescending(a => a.AppliedAt)
                .ToListAsync();
            
            var candidates = applications.Select(a => new {
                id = a.CandidateId,
                name = a.Candidate!.Name,
                email = a.Candidate.Email,
                position = a.Candidate.Position,
                stage = a.Stage,
                rating = a.Rating,
                source = a.Source,
                appliedAt = a.AppliedAt
            });

            return Ok(new
            {
                vacancy.Id, vacancy.Title, vacancy.Department, vacancy.Location,
                vacancy.Type, vacancy.SalaryMin, vacancy.SalaryMax, vacancy.Status,
                vacancy.Priority, vacancy.CreatedAt, vacancy.Description,
                vacancy.Requirements, vacancy.Responsibilities, vacancy.Benefits,
                vacancy.Skills, vacancy.ExperienceYears, vacancy.EducationLevel,
                Candidates = candidates
            });
        }

        [HttpGet("{id}/candidates")]
        public async Task<IActionResult> GetCandidatesByVacancy(long id)
        {
            var vacancy = await _context.Vacancies.FindAsync(id);
            if (vacancy == null) return NotFound();

            var applications = await _context.JobApplications
                .Include(a => a.Candidate)
                .Where(a => a.VacancyId == id)
                .OrderByDescending(a => a.AppliedAt)
                .ToListAsync();

            var candidates = applications.Select(a => new {
                id = a.CandidateId,
                name = a.Candidate!.Name,
                email = a.Candidate.Email,
                position = a.Candidate.Position,
                stage = a.Stage,
                rating = a.Rating,
                source = a.Source,
                appliedAt = a.AppliedAt
            });

            return Ok(candidates);
        }

        [HttpPost]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Create([FromBody] Vacancy vacancy)
        {
            vacancy.CreatedAt = DateTime.UtcNow;
            _context.Vacancies.Add(vacancy);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = vacancy.Id }, vacancy);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Update(long id, [FromBody] Vacancy vacancy)
        {
            var existing = await _context.Vacancies.FindAsync(id);
            if (existing == null) return NotFound();

            existing.Title = vacancy.Title;
            existing.Department = vacancy.Department;
            existing.Location = vacancy.Location;
            existing.Type = vacancy.Type;
            existing.SalaryMin = vacancy.SalaryMin;
            existing.SalaryMax = vacancy.SalaryMax;
            existing.Status = vacancy.Status;
            existing.Priority = vacancy.Priority;
            existing.Description = vacancy.Description;
            existing.Requirements = vacancy.Requirements;
            existing.Responsibilities = vacancy.Responsibilities;
            existing.Benefits = vacancy.Benefits;
            existing.Skills = vacancy.Skills;
            existing.ExperienceYears = vacancy.ExperienceYears;
            existing.EducationLevel = vacancy.EducationLevel;

            await _context.SaveChangesAsync();
            return Ok(existing);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Delete(long id)
        {
            var vacancy = await _context.Vacancies.FindAsync(id);
            if (vacancy == null) return NotFound();
            _context.Vacancies.Remove(vacancy);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}

