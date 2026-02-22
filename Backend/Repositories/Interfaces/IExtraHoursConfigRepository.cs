using Synaptica.API.Model;

namespace Synaptica.API.Repositories.Interfaces
{
    public interface IExtraHoursConfigRepository
    {
        Task<ExtraHoursConfig?> GetConfigAsync();
        Task<ExtraHoursConfig> UpdateConfigAsync(ExtraHoursConfig config);
    }
}
