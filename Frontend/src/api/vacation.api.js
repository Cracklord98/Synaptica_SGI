import { API_CONFIG, getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const vacationAPI = {
  // Get all vacations
  getAll: async () => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/api/vacations`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get vacation by ID
  getById: async (id) => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/api/vacations/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get vacations by employee
  getByEmployee: async (employeeId) => {
    const response = await axios.get(
      `${API_CONFIG.BASE_URL}/api/vacations/employee/${employeeId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  // Get vacation balance
  getBalance: async (employeeId) => {
    const response = await axios.get(
      `${API_CONFIG.BASE_URL}/api/vacations/balance/${employeeId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  // Get pending approvals
  getPendingApprovals: async () => {
    const response = await axios.get(
      `${API_CONFIG.BASE_URL}/api/vacations/pending-approvals`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  // Get calendar view
  getCalendar: async () => {
    const response = await axios.get(`${API_CONFIG.BASE_URL}/api/vacations/calendar`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Create vacation request
  create: async (vacationRequest) => {
    try {
      const response = await axios.post(`${API_CONFIG.BASE_URL}/api/vacations`, vacationRequest, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
  },

  // Update vacation request
  update: async (id, vacationRequest) => {
    try {
      const response = await axios.put(`${API_CONFIG.BASE_URL}/api/vacations/${id}`, vacationRequest, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
  },

  // Approve vacation
  approve: async (id, approvedBy) => {
    try {
      const response = await axios.post(
        `${API_CONFIG.BASE_URL}/api/vacations/${id}/approve`,
        { approvedBy },
        { headers: getAuthHeaders() }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
  },

  // Reject vacation
  reject: async (id, rejectedBy, reason) => {
    try {
      const response = await axios.post(
        `${API_CONFIG.BASE_URL}/api/vacations/${id}/reject`,
        { rejectedBy, reason },
        { headers: getAuthHeaders() }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
  },

  // Delete vacation request
  delete: async (id) => {
    try {
      const response = await axios.delete(`${API_CONFIG.BASE_URL}/api/vacations/${id}`, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
  },
};
