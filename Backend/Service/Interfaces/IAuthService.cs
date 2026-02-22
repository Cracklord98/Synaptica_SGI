namespace Synaptica.API.Service.Interfaces
{
    public interface IAuthService
    {
        Task<(string token, string refreshToken)> LoginAsync(string email, string password);
        Task ChangePasswordAsync(long userId, string currentPassword, string newPassword);
        Task ChangePasswordAdminAsync(long userId, string newPassword);
    }
}
