using System.Collections.Generic;

namespace Synaptica.API.Dto
{
    public class OrgChartNodeDTO
    {
        public long Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Position { get; set; }
        public string? Department { get; set; }
        
        // HR Analytics / Meta
        public string? Role { get; set; } // Consultor, Manager, Admin
        public string? RiskLevel { get; set; } // low, medium, high
        public int TechnicalSkillScore { get; set; }
        public int SoftSkillScore { get; set; }
        public int LeadershipScore { get; set; }
        public int EngagementScore { get; set; }
        
        public string? Strengths { get; set; }
        public string? Opportunities { get; set; }
        public string? Performance { get; set; } // 9-Box
        public string? Potential { get; set; } // 9-Box

        public string? Email { get; set; }
        public DateTime? JoiningDate { get; set; }

        // Hierarchical structure
        public List<OrgChartNodeDTO> Children { get; set; } = new List<OrgChartNodeDTO>();
    }
}
