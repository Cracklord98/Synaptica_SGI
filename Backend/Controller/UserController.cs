using Synaptica.API.Model;
using Microsoft.AspNetCore.Mvc;
using Synaptica.API.Service.Interfaces;
using Synaptica.API.Dto;
using System.Threading.Tasks;
using System.IO;
using Microsoft.AspNetCore.Http;

namespace Synaptica.API.Controllers
{
    [Route("api/users")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;

        public UserController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userService.GetAllAsync();
            return Ok(users.Select(user => new UserDTO
            {
                Id = user.id,
                Email = user.email,
                Name = user.name,
                Username = user.username,
                Role = user.role,
                PhotoUrl = user.PhotoUrl,
                Bio = user.Bio,
                Phrase = user.Phrase
            }));
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetUserById(long id)
        {
            try
            {
                var user = await _userService.GetUserByIdAsync(id);
                if (user == null)
                    return NotFound(new { error = "Usuario no encontrado" });

                return Ok(new UserDTO
                {
                    Id = user.id,
                    Email = user.email,
                    Name = user.name,
                    Username = user.username,
                    Role = user.role,
                    PhotoUrl = user.PhotoUrl,
                    Bio = user.Bio,
                    Phrase = user.Phrase
                });
            }
            catch (InvalidOperationException ex)
            {
                return NotFound(new { error = ex.Message });
            }
        }

        [HttpGet("email/{email}")]
        public async Task<IActionResult> GetUserByEmail(string email)
        {
            try
            {
                var user = await _userService.GetUserByEmailAsync(email);
                if (user == null)
                    return NotFound(new { error = "Usuario no encontrado" });

                return Ok(new UserDTO
                {
                    Id = user.id,
                    Email = user.email,
                    Name = user.name,
                    Username = user.username,
                    Role = user.role,
                    PhotoUrl = user.PhotoUrl,
                    Bio = user.Bio,
                    Phrase = user.Phrase
                });
            }
            catch (InvalidOperationException ex)
            {
                return NotFound(new { error = ex.Message });
            }
        }

        [HttpPost]
        public async Task<IActionResult> CreateUser([FromBody] CreateUserDTO dto)
        {
            if (await _userService.EmailExistsAsync(dto.Email))
            {
                return BadRequest(new { error = "El email ya está registrado" });
            }

            var user = new User
            {
                email = dto.Email,
                name = dto.Name,
                passwordHash = dto.Password, // En producción, usar hash
                username = dto.Username,
                role = dto.Role,
                PhotoUrl = dto.PhotoUrl,
                Bio = dto.Bio,
                Phrase = dto.Phrase
            };

            await _userService.SaveUserAsync(user);

            return CreatedAtAction(nameof(GetUserById), new { id = user.id }, new UserDTO
            {
                Id = user.id,
                Email = user.email,
                Name = user.name,
                Username = user.username,
                Role = user.role,
                PhotoUrl = user.PhotoUrl,
                Bio = user.Bio,
                Phrase = user.Phrase
            });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUser(long id, [FromBody] UpdateUserDTO dto)
        {
            try
            {
                var existingUser = await _userService.GetUserByIdAsync(id);
                if (existingUser == null)
                    return NotFound(new { error = "Usuario no encontrado" });

                // Actualizar solo los campos proporcionados
                if (!string.IsNullOrEmpty(dto.Email))
                {
                    if (dto.Email != existingUser.email && await _userService.EmailExistsAsync(dto.Email))
                    {
                        return BadRequest(new { error = "El email ya está registrado" });
                    }
                    existingUser.email = dto.Email;
                }

                if (!string.IsNullOrEmpty(dto.Name))
                    existingUser.name = dto.Name;

                if (!string.IsNullOrEmpty(dto.Password))
                    existingUser.passwordHash = dto.Password; // En producción, usar hash

                if (!string.IsNullOrEmpty(dto.Username))
                    existingUser.username = dto.Username;

                if (!string.IsNullOrEmpty(dto.Role))
                    existingUser.role = dto.Role;

                if (dto.PhotoUrl != null) existingUser.PhotoUrl = dto.PhotoUrl;
                if (dto.Bio != null) existingUser.Bio = dto.Bio;
                if (dto.Phrase != null) existingUser.Phrase = dto.Phrase;

                await _userService.UpdateUserAsync(existingUser);

                return Ok(new UserDTO
                {
                    Id = existingUser.id,
                    Email = existingUser.email,
                    Name = existingUser.name,
                    Username = existingUser.username,
                    Role = existingUser.role,
                    PhotoUrl = existingUser.PhotoUrl,
                    Bio = existingUser.Bio,
                    Phrase = existingUser.Phrase
                });
            }
            catch (InvalidOperationException ex)
            {
                return NotFound(new { error = ex.Message });
            }
        }

        [HttpPost("{id}/upload-photo")]
        public async Task<IActionResult> UploadPhoto(long id, IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest(new { error = "No se ha seleccionado ningún archivo" });

            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
            var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
            
            if (!allowedExtensions.Contains(extension))
                return BadRequest(new { error = "Tipo de archivo no permitido. Use JPG, PNG, WEBP o GIF." });

            var user = await _userService.GetUserByIdAsync(id);
            if (user == null)
                return NotFound(new { error = "Usuario no encontrado" });

            var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "profiles");
            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            var uniqueFileName = $"{id}_{Guid.NewGuid()}{extension}";
            var filePath = Path.Combine(uploadsFolder, uniqueFileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            // Actualizar URL en el usuario. Usa la base URL local o relativa dependiendo del frontend
            var photoUrl = $"https://localhost:7086/uploads/profiles/{uniqueFileName}";
            user.PhotoUrl = photoUrl;
            await _userService.UpdateUserAsync(user);

            return Ok(new { photoUrl });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(long id)
        {
            try
            {
                await _userService.DeleteUserAsync(id);
                return NoContent();
            }
            catch (InvalidOperationException ex)
            {
                return NotFound(new { error = ex.Message });
            }
        }
    }
}