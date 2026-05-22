import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const getAllEmployees = async () => {
  try {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/api/employee`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener empleados:", error.message);
    throw error;
  }
};

export const addEmployee = async (employeeData) => {
  try {
    const formattedData = {
      Id: employeeData.ObjectId || employeeData.id,
      Name: employeeData.name,
      Position: employeeData.position,
      Salary: employeeData.salary,
      ManagerId: employeeData.manager_id || employeeData.ManagerId,
      Role: employeeData.role,
    };

    const response = await axios.post(`${API_CONFIG.BASE_URL}/api/employee`, formattedData, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error("Error al agregar empleado:", error);
    throw error.response?.data?.error ? new Error(error.response.data.error) : error;
  }
};

export const findEmployee = async (id) => {
  try {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/api/employee/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error("Error al buscar empleado:", error.message);
    throw error;
  }
};

export const updateEmployee = async (employeeId, employeeData) => {
  try {
    const transformedData = {
      Name: employeeData.name,
      Position: employeeData.position,
      Salary: employeeData.salary,
      ManagerId: employeeData.manager_id,
      Role: employeeData.role,
      Performance: employeeData.performance,
      Potential: employeeData.potential,
    };

    const response = await axios.put(`${API_CONFIG.BASE_URL}/api/employee/${employeeId}`, transformedData, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error("Error al actualizar empleado:", error);
    throw error.response?.data?.error ? new Error(error.response.data.error) : error;
  }
};

export const deleteEmployee = async (employeeId) => {
  if (!employeeId || isNaN(employeeId)) {
    throw new Error("El id del empleado es incorrecto");
  }
  try {
    await axios.delete(`${API_CONFIG.BASE_URL}/api/employee/${employeeId}`, {
      headers: getAuthHeaders(),
    });
    return true;
  } catch (error) {
    console.error("Error al eliminar empleado:", error);
    throw error.response?.data?.message ? new Error(error.response.data.message) : error;
  }
};

export const getOrganizationHierarchy = async () => {
  try {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/api/employee/hierarchy`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error("Error al obtener la jerarquía empresarial:", error.message);
    throw error;
  }
};
