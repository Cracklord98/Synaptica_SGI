using Synaptica.API.Model;
using Synaptica.API.Dto;

namespace Synaptica.API.Service.Interfaces
{
    public interface IEmployeeService
    {
        Task<List<Employee>> GetEmployeesByManagerIdAsync(long managerId);
        Task<Employee> GetByIdAsync(long id);
        Task<List<Employee>> GetAllAsync();
        Task<Employee> AddEmployeeAsync(Employee employee);
        Task<Employee> UpdateEmployeeAsync(long id, UpdateEmployeeDTO dto);
        Task DeleteEmployeeAsync(long id);
        Task<bool> EmployeeExistsAsync(long id);

    }
}
