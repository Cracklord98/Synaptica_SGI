import { API_CONFIG, getAuthHeaders } from "./config";

export const disabilityAPI = {
  // Get all disabilities
  getAll: async () => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/disabilities`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Error fetching disabilities");
    return response.json();
  },

  // Get disability by ID
  getById: async (id) => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/disabilities/${id}`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Error fetching disability");
    return response.json();
  },

  // Get disabilities by employee
  getByEmployee: async (employeeId) => {
    const response = await fetch(
      `${API_CONFIG.baseURL}/api/disabilities/employee/${employeeId}`,
      {
        headers: getAuthHeaders(),
      }
    );
    if (!response.ok) throw new Error("Error fetching employee disabilities");
    return response.json();
  },

  // Get disabilities by status
  getByStatus: async (status) => {
    const response = await fetch(
      `${API_CONFIG.baseURL}/api/disabilities/status/${status}`,
      {
        headers: getAuthHeaders(),
      }
    );
    if (!response.ok) throw new Error("Error fetching disabilities by status");
    return response.json();
  },

  // Get statistics
  getStats: async () => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/disabilities/stats`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Error fetching disability stats");
    return response.json();
  },

  // Create disability
  create: async (disability) => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/disabilities`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(disability),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error creating disability");
    }
    return response.json();
  },

  // Update disability
  update: async (id, disability) => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/disabilities/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(disability),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error updating disability");
    }
    return response.json();
  },

  // Delete disability
  delete: async (id) => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/disabilities/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error deleting disability");
    }
    return response.json();
  },
};
