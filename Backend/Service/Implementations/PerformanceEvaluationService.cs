using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Synaptica.API.Model;
using Synaptica.API.Repositories.Interfaces;
using Synaptica.API.Service.Interfaces;

namespace Synaptica.API.Service.Implementations
{
    public class PerformanceEvaluationService : IPerformanceEvaluationService
    {
        private readonly IPerformanceEvaluationRepository _performanceEvaluationRepository;
        private readonly IEmployeeRepository _employeeRepository;

        public PerformanceEvaluationService(
            IPerformanceEvaluationRepository performanceEvaluationRepository,
            IEmployeeRepository employeeRepository)
        {
            _performanceEvaluationRepository = performanceEvaluationRepository;
            _employeeRepository = employeeRepository;
        }

        public async Task<PerformanceEvaluation?> GetByIdAsync(long id)
        {
            return await _performanceEvaluationRepository.GetByIdAsync(id);
        }

        public async Task<PerformanceEvaluation?> GetLatestByEmployeeIdAsync(long employeeId)
        {
            return await _performanceEvaluationRepository.GetLatestByEmployeeIdAsync(employeeId);
        }

        public async Task<List<PerformanceEvaluation>> GetByEmployeeIdAsync(long employeeId)
        {
            return await _performanceEvaluationRepository.GetByEmployeeIdAsync(employeeId);
        }

        public async Task<List<PerformanceEvaluation>> GetAllAsync()
        {
            return await _performanceEvaluationRepository.GetAllAsync();
        }

        public async Task<PerformanceEvaluation> SaveEvaluationAsync(PerformanceEvaluation evaluation)
        {
            // Validate employee existence
            var employee = await _employeeRepository.GetByIdAsync(evaluation.EmployeeId);
            if (employee == null)
            {
                throw new KeyNotFoundException($"Empleado con ID {evaluation.EmployeeId} no encontrado.");
            }

            // Fallback for period if not set
            if (string.IsNullOrEmpty(evaluation.Period))
            {
                evaluation.Period = "Annual 2026";
            }

            // Sync with employee fields
            employee.performance = evaluation.Performance;
            employee.potential = evaluation.Potential;
            await _employeeRepository.UpdateAsync(employee);

            // Check if evaluation already exists for this employee in the same period
            var existingEvaluations = await _performanceEvaluationRepository.GetByEmployeeIdAsync(evaluation.EmployeeId);
            var existingInPeriod = existingEvaluations.Find(pe => pe.Period != null && pe.Period.Equals(evaluation.Period, StringComparison.OrdinalIgnoreCase));

            if (existingInPeriod != null)
            {
                // Update existing record
                existingInPeriod.EvaluatorId = evaluation.EvaluatorId;
                existingInPeriod.EvaluationDate = DateTime.UtcNow;
                existingInPeriod.Performance = evaluation.Performance;
                existingInPeriod.Potential = evaluation.Potential;
                existingInPeriod.TechnicalSkillScore = evaluation.TechnicalSkillScore;
                existingInPeriod.SoftSkillScore = evaluation.SoftSkillScore;
                existingInPeriod.LeadershipScore = evaluation.LeadershipScore;
                existingInPeriod.EngagementScore = evaluation.EngagementScore;
                existingInPeriod.Strengths = evaluation.Strengths;
                existingInPeriod.Opportunities = evaluation.Opportunities;
                existingInPeriod.RiskLevel = evaluation.RiskLevel;
                existingInPeriod.Comments = evaluation.Comments;

                await _performanceEvaluationRepository.UpdateAsync(existingInPeriod);
                return existingInPeriod;
            }
            else
            {
                // Create new record
                evaluation.EvaluationDate = DateTime.UtcNow;
                return await _performanceEvaluationRepository.AddAsync(evaluation);
            }
        }

        public async Task DeleteEvaluationAsync(long id)
        {
            await _performanceEvaluationRepository.DeleteAsync(id);
        }
    }
}
