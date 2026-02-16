using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using ExtraHours.API.Model;
using Microsoft.Extensions.Configuration;

namespace ExtraHours.API.Utils
{
    public class JWTUtils : IJWTUtils
    {
        private readonly SymmetricSecurityKey _key;
        private readonly string _issuer;
        private readonly string _audience;
        private const long ACCESS_TOKEN_EXPIRATION = 3600000; // 1 hora
        private const long REFRESH_TOKEN_EXPIRATION = 604800000; // 7 días

        public JWTUtils(IConfiguration configuration)
        {
            var secretString = configuration["JWT_SECRET"] ?? configuration["JwtSettings:SecretKey"] ?? configuration["JwtSettings:Key"];
            if (string.IsNullOrEmpty(secretString))
                throw new Exception("JWT SecretKey is not configured.");
            _key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretString));

            _issuer = configuration["JWT_ISSUER"] ?? configuration["JwtSettings:Issuer"] ?? "ExtraHours.API";
            _audience = configuration["JWT_AUDIENCE"] ?? configuration["JwtSettings:Audience"] ?? "ExtraHours.Client";
        }

        public string GenerateToken(User user)
        {
            var claims = new List<Claim>
            {
                new Claim("unique_name", user.email.Trim()),
                new Claim("name", user.name.Trim()),
                new Claim("role", user.role),
                new Claim("id", user.id.ToString())
            };
            return CreateToken(claims, ACCESS_TOKEN_EXPIRATION);
        }

        public string GenerateRefreshToken(User user)
        {
            var claims = new List<Claim>
            {
                new Claim("unique_name", user.email.Trim()),
                new Claim("id", user.id.ToString())
            };
            return CreateToken(claims, REFRESH_TOKEN_EXPIRATION);
        }

        private string CreateToken(IEnumerable<Claim> claims, long expiration)
        {
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddMilliseconds(expiration),
                Issuer = _issuer,
                Audience = _audience,
                SigningCredentials = new SigningCredentials(_key, SecurityAlgorithms.HmacSha256Signature)
            };
            var tokenHandler = new JwtSecurityTokenHandler();
            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }

        public ClaimsPrincipal ExtractClaims(string token)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var validationParameters = new TokenValidationParameters
            {
                ValidateIssuerSigningKey = true,
                IssuerSigningKey = _key,
                ValidateIssuer = false,
                ValidateAudience = false,
                ClockSkew = TimeSpan.Zero
            };
            return tokenHandler.ValidateToken(token, validationParameters, out _);
        }

        public bool IsTokenValid(string token, User user)
        {
            try
            {
                var principal = ExtractClaims(token);
                var username = principal.Identity?.Name;
                var userId = principal.Claims.FirstOrDefault(c => c.Type == "id")?.Value;
                return username == user.email && userId == user.id.ToString();
            }
            catch
            {
                return false;
            }
        }
    }
}
