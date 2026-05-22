using Synaptica.API.Data;
using Synaptica.API.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace Synaptica.API.Controller
{
    public class CandidateDTO
    {
        public long Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string? Phone { get; set; }
        public string? Position { get; set; }
        public string Stage { get; set; } = "Postulación";
        public double Rating { get; set; } = 0;
        public string? Source { get; set; }
        public string? Notes { get; set; }
        public int TechnicalScore { get; set; } = 0;
        public int SoftSkillsScore { get; set; } = 0;
        public int CulturalFitScore { get; set; } = 0;
        public int ProblemSolvingScore { get; set; } = 0;
        public string? Strengths { get; set; } 
        public string? Opportunities { get; set; }
        public long? VacancyId { get; set; }
    }

    [Route("api/hr/candidates")]
    [ApiController]
    [Authorize]
    public class CandidateController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CandidateController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var apps = await _context.JobApplications
                .Include(a => a.Candidate)
                .Include(a => a.Vacancy)
                .OrderByDescending(a => a.AppliedAt)
                .ToListAsync();
            
            var result = apps.Select(a => new {
                id = a.CandidateId,
                applicationId = a.Id,
                name = a.Candidate!.Name,
                email = a.Candidate.Email,
                phone = a.Candidate.Phone,
                position = a.Candidate.Position,
                stage = a.Stage,
                rating = a.Rating,
                source = a.Source,
                appliedAt = a.AppliedAt,
                notes = a.Notes,
                vacancyId = a.VacancyId,
                vacancy = a.Vacancy,
                technicalScore = a.TechnicalScore,
                softSkillsScore = a.SoftSkillsScore,
                culturalFitScore = a.CulturalFitScore,
                problemSolvingScore = a.ProblemSolvingScore,
                strengths = a.Strengths,
                opportunities = a.Opportunities
            });
            return Ok(result);
        }

        [HttpGet("by-vacancy/{vacancyId}")]
        public async Task<IActionResult> GetByVacancy(long vacancyId)
        {
            var apps = await _context.JobApplications
                .Include(a => a.Candidate)
                .Where(a => a.VacancyId == vacancyId)
                .ToListAsync();
                
            var result = apps.Select(a => new {
                id = a.CandidateId,
                applicationId = a.Id,
                name = a.Candidate!.Name,
                email = a.Candidate.Email,
                phone = a.Candidate.Phone,
                position = a.Candidate.Position,
                stage = a.Stage,
                rating = a.Rating,
                source = a.Source,
                appliedAt = a.AppliedAt,
                notes = a.Notes,
                vacancyId = a.VacancyId,
                technicalScore = a.TechnicalScore,
                softSkillsScore = a.SoftSkillsScore,
                culturalFitScore = a.CulturalFitScore,
                problemSolvingScore = a.ProblemSolvingScore,
                strengths = a.Strengths,
                opportunities = a.Opportunities
            });
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var app = await _context.JobApplications
                .Include(a => a.Candidate)
                .Include(a => a.Vacancy)
                // we assume id is candidateId for backwards compat, and we just grab the first application
                .FirstOrDefaultAsync(a => a.CandidateId == id);
            
            if (app == null) return NotFound();

            return Ok(new {
                id = app.CandidateId,
                applicationId = app.Id,
                name = app.Candidate!.Name,
                email = app.Candidate.Email,
                phone = app.Candidate.Phone,
                position = app.Candidate.Position,
                stage = app.Stage,
                rating = app.Rating,
                source = app.Source,
                appliedAt = app.AppliedAt,
                notes = app.Notes,
                vacancyId = app.VacancyId,
                vacancy = app.Vacancy,
                technicalScore = app.TechnicalScore,
                softSkillsScore = app.SoftSkillsScore,
                culturalFitScore = app.CulturalFitScore,
                problemSolvingScore = app.ProblemSolvingScore,
                strengths = app.Strengths,
                opportunities = app.Opportunities
            });
        }

        [HttpPost]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Create([FromBody] CandidateDTO dto)
        {
            var candidate = new Candidate
            {
                Name = dto.Name,
                Email = dto.Email,
                Phone = dto.Phone,
                Position = dto.Position
            };
            
            _context.Candidates.Add(candidate);
            await _context.SaveChangesAsync();
            
            var application = new JobApplication
            {
                CandidateId = candidate.Id,
                VacancyId = dto.VacancyId ?? 0,
                Stage = dto.Stage,
                Rating = dto.Rating,
                Source = dto.Source,
                Notes = dto.Notes,
                TechnicalScore = dto.TechnicalScore,
                SoftSkillsScore = dto.SoftSkillsScore,
                CulturalFitScore = dto.CulturalFitScore,
                ProblemSolvingScore = dto.ProblemSolvingScore,
                Strengths = dto.Strengths,
                Opportunities = dto.Opportunities,
                AppliedAt = DateTime.UtcNow
            };
            
            _context.JobApplications.Add(application);
            await _context.SaveChangesAsync();
            
            return CreatedAtAction(nameof(GetById), new { id = candidate.Id }, dto);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Update(long id, [FromBody] CandidateDTO dto)
        {
            var candidate = await _context.Candidates.FindAsync(id);
            if (candidate == null) return NotFound();

            candidate.Name = dto.Name;
            candidate.Email = dto.Email;
            candidate.Phone = dto.Phone;
            candidate.Position = dto.Position;

            var app = await _context.JobApplications.FirstOrDefaultAsync(a => a.CandidateId == id);
            if (app != null)
            {
                app.Stage = dto.Stage;
                app.Rating = dto.Rating;
                app.Source = dto.Source;
                app.Notes = dto.Notes;
                app.VacancyId = dto.VacancyId ?? app.VacancyId;
                app.TechnicalScore = dto.TechnicalScore;
                app.SoftSkillsScore = dto.SoftSkillsScore;
                app.CulturalFitScore = dto.CulturalFitScore;
                app.ProblemSolvingScore = dto.ProblemSolvingScore;
                app.Strengths = dto.Strengths;
                app.Opportunities = dto.Opportunities;
            }

            await _context.SaveChangesAsync();
            return Ok(dto);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "manager, superusuario, empleado")]
        public async Task<IActionResult> Delete(long id)
        {
            var candidate = await _context.Candidates.FindAsync(id);
            if (candidate == null) return NotFound();
            
            var apps = await _context.JobApplications.Where(a => a.CandidateId == id).ToListAsync();
            _context.JobApplications.RemoveRange(apps);
            _context.Candidates.Remove(candidate);
            
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
