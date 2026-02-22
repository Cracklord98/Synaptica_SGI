using Synaptica.API.Model;

namespace Synaptica.API.Service.Interfaces
{
    public interface IExtraHoursConfigService
    {
        Task<ExtraHoursConfig> GetConfigAsync();
        Task<ExtraHoursConfig> UpdateConfigAsync(ExtraHoursConfig config);
    }
}
