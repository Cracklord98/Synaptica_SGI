import { API_CONFIG, getAuthHeaders } from "./config";

export const vacationAPI = {
  // Get all vacations
  getAll: async () => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/vacations`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Error fetching vacations");
    return response.json();
  },

  // Get vacation by ID
  getById: async (id) => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/vacations/${id}`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Error fetching vacation");
    return response.json();
  },

  // Get vacations by employee
  getByEmployee: async (employeeId) => {
    const response = await fetch(
      `${API_CONFIG.baseURL}/api/vacations/employee/${employeeId}`,
      {
        headers: getAuthHeaders(),
      }
    );
    if (!response.ok) throw new Error("Error fetching employee vacations");
    return response.json();
  },

  // Get vacation balance
  getBalance: async (employeeId) => {
    const response = await fetch(
      `${API_CONFIG.baseURL}/api/vacations/balance/${employeeId}`,
      {
        headers: getAuthHeaders(),
      }
    );
    if (!response.ok) throw new Error("Error fetching vacation balance");
    return response.json();
  },

  // Get pending approvals
  getPendingApprovals: async () => {
    const response = await fetch(
      `${API_CONFIG.baseURL}/api/vacations/pending-approvals`,
      {
        headers: getAuthHeaders(),
      }
    );
    if (!response.ok) throw new Error("Error fetching pending approvals");
    return response.json();
  },

  // Get calendar view
  getCalendar: async () => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/vacations/calendar`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Error fetching vacation calendar");
    return response.json();
  },

  // Create vacation request
  create: async (vacationRequest) => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/vacations`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(vacationRequest),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error creating vacation request");
    }
    return response.json();
  },

  // Update vacation request
  update: async (id, vacationRequest) => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/vacations/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(vacationRequest),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error updating vacation request");
    }
    return response.json();
  },

  // Approve vacation
  approve: async (id, approvedBy) => {
    const response = await fetch(
      `${API_CONFIG.baseURL}/api/vacations/${id}/approve`,
      {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ approvedBy }),
      }
    );
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error approving vacation");
    }
    return response.json();
  },

  // Reject vacation
  reject: async (id, rejectedBy, reason) => {
    const response = await fetch(
      `${API_CONFIG.baseURL}/api/vacations/${id}/reject`,
      {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ rejectedBy, reason }),
      }
    );
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error rejecting vacation");
    }
    return response.json();
  },

  // Delete vacation request
  delete: async (id) => {
    const response = await fetch(`${API_CONFIG.baseURL}/api/vacations/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error deleting vacation request");
    }
    return response.json();
  },
};
