import { API_BASE_URL, getAuthHeaders } from "../environments/api.config";
import axios from "axios";

const BASE_URL = `${API_BASE_URL}/api/activities`;

export const ActivityService = {
  // Get all activities
  getAllActivities: async () => {
    const response = await axios.get(BASE_URL, { headers: getAuthHeaders() });
    return response.data;
  },

  // Get activity by ID
  getActivityById: async (id) => {
    const response = await axios.get(`${BASE_URL}/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get my activities
  getMyActivities: async () => {
    const response = await axios.get(`${BASE_URL}/my-activities`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get activities by employee
  getActivitiesByEmployee: async (employeeId) => {
    const response = await axios.get(`${BASE_URL}/employee/${employeeId}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get activities by project
  getActivitiesByProject: async (projectId) => {
    const response = await axios.get(`${BASE_URL}/project/${projectId}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get activities by date range
  getActivitiesByDateRange: async (startDate, endDate) => {
    const response = await axios.get(`${BASE_URL}/date-range`, {
      params: { startDate, endDate },
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get overdue activities
  getOverdueActivities: async () => {
    const response = await axios.get(`${BASE_URL}/overdue`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get weekly tracking
  getWeeklyTracking: async (employeeId, weekStart) => {
    const params = {};
    if (employeeId) params.employeeId = employeeId;
    if (weekStart) params.weekStart = weekStart;

    const response = await axios.get(`${BASE_URL}/weekly-tracking`, {
      params,
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get monthly tracking
  getMonthlyTracking: async (employeeId, year, month) => {
    const params = {};
    if (employeeId) params.employeeId = employeeId;
    if (year) params.year = year;
    if (month) params.month = month;

    const response = await axios.get(`${BASE_URL}/monthly-tracking`, {
      params,
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get activity statistics
  getActivityStatistics: async (employeeId, startDate, endDate) => {
    const params = {};
    if (employeeId) params.employeeId = employeeId;
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;

    const response = await axios.get(`${BASE_URL}/statistics`, {
      params,
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get team dashboard
  getTeamDashboard: async (startDate, endDate, managerId) => {
    const params = { startDate, endDate };
    if (managerId) params.managerId = managerId;

    const response = await axios.get(`${BASE_URL}/team-dashboard`, {
      params,
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Create activity
  createActivity: async (activity) => {
    const response = await axios.post(BASE_URL, activity, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Update activity
  updateActivity: async (id, activity) => {
    const response = await axios.put(`${BASE_URL}/${id}`, activity, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Update activity status
  updateActivityStatus: async (id, status, actualHours) => {
    const response = await axios.patch(
      `${BASE_URL}/${id}/status`,
      { status, actualHours },
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  // Log hours
  logHours: async (id, hours, comments) => {
    const response = await axios.patch(
      `${BASE_URL}/${id}/hours`,
      { hours, comments },
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  // Delete activity
  deleteActivity: async (id) => {
    const response = await axios.delete(`${BASE_URL}/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },
};

// Activity type options
export const ACTIVITY_TYPES = [
  { value: "project", label: "Proyecto" },
  { value: "personal", label: "Personal" },
  { value: "meeting", label: "Reunión" },
  { value: "training", label: "Capacitación" },
  { value: "support", label: "Soporte" },
  { value: "other", label: "Otro" },
];

// Status options
export const ACTIVITY_STATUSES = [
  { value: "pending", label: "Pendiente", color: "default" },
  { value: "in_progress", label: "En Progreso", color: "processing" },
  { value: "completed", label: "Completada", color: "success" },
  { value: "cancelled", label: "Cancelada", color: "error" },
  { value: "blocked", label: "Bloqueada", color: "warning" },
];

// Priority options
export const ACTIVITY_PRIORITIES = [
  { value: "low", label: "Baja", color: "green" },
  { value: "medium", label: "Media", color: "blue" },
  { value: "high", label: "Alta", color: "orange" },
  { value: "urgent", label: "Urgente", color: "red" },
];

export default ActivityService;
