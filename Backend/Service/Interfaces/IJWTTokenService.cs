namespace Synaptica.API.Service.Interfaces
{
    public interface IJWTTokenService
    {
        void InvalidateToken(string token);
        bool IsTokenInvalid(string token);
    }
}
