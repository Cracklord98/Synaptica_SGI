using Synaptica.API.Data;
using Synaptica.API.Model;
using Synaptica.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Synaptica.API.Repositories.Implementations
{
    public class UserRepository : IUserRepository
    {
        private readonly AppDbContext _context;

        public UserRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<User?> GetUserByEmailAsync(string email)
        {
            // Búsqueda insensible a mayúsculas/minúsculas para mayor robustez
            return await _context.Users
                .AsNoTracking()
                .FirstOrDefaultAsync(u => u.email.ToLower() == email.ToLower());
        }
        public async Task<User?> FindByEmailAsync(string email)
        {
            return await _context.Users
                .AsNoTracking()
                .FirstOrDefaultAsync(u => EF.Functions.Like(u.email, email));
        }
        public async Task<User?> GetUserByIdAsync(long userId)
        {
            return await _context.Users
                .AsNoTracking()
                .FirstOrDefaultAsync(u => u.id == userId);
        }
        public async Task<List<User>> GetAllAsync()
        {
            return await _context.Users.AsNoTracking().ToListAsync();
        }


        public async Task SaveAsync(User user)
        {
            _context.Users.Add(user);
            await _context.SaveChangesAsync();
        }


        public async Task UpdateUserAsync(User user)
        {
            var existingUser = await _context.Users.FindAsync(user.id);

            if (existingUser == null)
            {
                throw new InvalidOperationException("User not found");
            }

            existingUser.email = user.email;
            existingUser.name = user.name;
            existingUser.passwordHash = user.passwordHash;
            existingUser.role = user.role;
            existingUser.username = user.username;

            _context.Entry(existingUser).State = EntityState.Modified;
            await _context.SaveChangesAsync();
        }

        public async Task DeleteUserAsync(long userId)
        {
            var user = await _context.Users.FindAsync(userId);
            if (user == null)
            {
                throw new InvalidOperationException("User not found");
            }

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();
        }

        public async Task<bool> EmailExistsAsync(string email)
        {
            return await _context.Users.AnyAsync(u => u.email == email);
        }

    }
}
