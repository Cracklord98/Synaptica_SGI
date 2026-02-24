import { API_CONFIG, getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const disabilityAPI = {
  // Get all disabilities
  getAll: async () => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/api/disabilities`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get disability by ID
  getById: async (id) => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/api/disabilities/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get disabilities by employee
  getByEmployee: async (employeeId) => {
    const response = await axios.get(
      `${API_CONFIG.BASE_URL}/api/disabilities/employee/${employeeId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  // Get disabilities by status
  getByStatus: async (status) => {
    const response = await axios.get(
      `${API_CONFIG.BASE_URL}/api/disabilities/status/${status}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  // Get statistics
  getStats: async () => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/api/disabilities/stats`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Create disability
  create: async (disability) => {
    try {
      const response = await axios.post(`${API_CONFIG.BASE_URL}/api/disabilities`, disability, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
  },

  // Update disability
  update: async (id, disability) => {
    try {
      const response = await axios.put(`${API_CONFIG.BASE_URL}/api/disabilities/${id}`, disability, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
  },

  // Delete disability
  delete: async (id) => {
    try {
      const response = await axios.delete(`${API_CONFIG.BASE_URL}/api/disabilities/${id}`, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
  },
};
