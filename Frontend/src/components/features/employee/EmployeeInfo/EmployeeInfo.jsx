import { AutoComplete, Spin } from "antd";
import { useState, useEffect } from "react";
import "./EmployeeInfo.scss";
import { findEmployee, getAllEmployees } from "../../../../api/employee.api";
import PropTypes from "prop-types";
import { Search, User } from "lucide-react";

export const EmployeeInfo = ({ onIdChange, reset, setReset }) => {
  const [employee, setEmployee] = useState({});
  const [notFound, setNotFound] = useState(false);
  const [allEmployees, setAllEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [options, setOptions] = useState([]);

  // Load all employees on mount for autocomplete
  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const employees = await getAllEmployees();
        setAllEmployees(employees);
      } catch (error) {
        console.error("Error loading employees:", error);
      }
    };
    loadEmployees();
  }, []);

  // Filter employees based on search input
  const handleSearch = (value) => {
    setSearchValue(value);
    
    if (!value || value.length < 2) {
      setOptions([]);
      return;
    }

    const searchLower = value.toLowerCase();
    const filtered = allEmployees
      .filter(emp => 
        emp.name.toLowerCase().includes(searchLower) ||
        emp.id.toString().includes(value)
      )
      .slice(0, 10) // Limit to 10 results
      .map(emp => ({
        value: `${emp.name} (ID: ${emp.id})`,
        label: (
          <div className="employee-option">
            <User size={14} />
            <span className="employee-name">{emp.name}</span>
            <span className="employee-id">ID: {emp.id}</span>
          </div>
        ),
        employee: emp
      }));

    setOptions(filtered);
  };

  // Handle employee selection
  const onSelect = async (value, option) => {
    setLoading(true);
    setNotFound(false);
    
    try {
      const employeeId = option && option.employee ? option.employee.id : value;
      const data = await findEmployee(employeeId);
      setEmployee(data);
      setNotFound(false);
      onIdChange(employeeId);
      setSearchValue(`${data.name} (ID: ${data.id})`);
    } catch (error) {
      console.error(error);
      setNotFound(true);
      setEmployee({});
    } finally {
      setLoading(false);
    }
  };

  // Handle manual search (when user presses Enter)
  const onManualSearch = async (value) => {
    if (!value) return;
    
    setLoading(true);
    setNotFound(false);

    try {
      // Try to find by ID first
      const data = await findEmployee(value);
      setEmployee(data);
      setNotFound(false);
      onIdChange(value);
      setSearchValue(`${data.name} (ID: ${data.id})`);
    } catch (error) {
      // If not found by ID, try to find by name
      const found = allEmployees.find(emp => 
        emp.name.toLowerCase() === value.toLowerCase()
      );
      
      if (found) {
        setEmployee(found);
        setNotFound(false);
        onIdChange(found.id);
        setSearchValue(`${found.name} (ID: ${found.id})`);
      } else {
        console.error(error);
        setNotFound(true);
        setEmployee({});
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (reset) {
      setEmployee({});
      setNotFound(false);
      setSearchValue("");
      setOptions([]);
      setReset(false);
    }
  }, [reset, setReset]);

  return (
    <div className="employee-info-container">
      <div className="search-container">
        <label className="search-label">
          <Search size={16} />
          Buscar Empleado
        </label>
        <AutoComplete
          value={searchValue}
          options={options}
          onSearch={handleSearch}
          onSelect={onSelect}
          onChange={setSearchValue}
          placeholder="Buscar por nombre o ID..."
          className="employee-search"
          notFoundContent={loading ? <Spin size="small" /> : "No se encontraron empleados"}
          allowClear
        />
        <button 
          onClick={() => onManualSearch(searchValue)}
          className="search-button"
          disabled={loading || !searchValue}
        >
          {loading ? <Spin size="small" /> : "Buscar"}
        </button>
        
        {notFound && (
          <div className="error-message">
            Empleado no encontrado. Intente con otro nombre o ID.
          </div>
        )}
      </div>

      {!!Object.keys(employee).length && (
        <div className="employee-details">
          <div className="detail-item">
            <div className="detail-label">Empleado</div>
            <div className="detail-value">{employee.name}</div>
          </div>
          <div className="detail-item">
            <div className="detail-label">ID</div>
            <div className="detail-value">{employee.id}</div>
          </div>
          <div className="detail-item">
            <div className="detail-label">Cargo</div>
            <div className="detail-value">{employee.position}</div>
          </div>
          <div className="detail-item">
            <div className="detail-label">Salario</div>
            <div className="detail-value">
              ${employee.salary?.toLocaleString() || "N/A"}
            </div>
          </div>
          <div className="detail-item">
            <div className="detail-label">Manager</div>
            <div className="detail-value">
              {employee.manager?.name ?? "Sin manager asignado"}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Definir las validaciones de las propiedades
EmployeeInfo.propTypes = {
  onIdChange: PropTypes.func.isRequired,
  reset: PropTypes.bool.isRequired,
  setReset: PropTypes.func.isRequired,
};
