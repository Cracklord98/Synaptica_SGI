import { API_BASE_URL, getAuthHeaders } from "../environments/api.config";
import axios from "axios";

const BASE_URL = `${API_BASE_URL}/api/projects`;

export const ProjectService = {
  // Get all projects
  getAllProjects: async () => {
    const response = await axios.get(BASE_URL, { headers: getAuthHeaders() });
    return response.data;
  },

  // Get project by ID
  getProjectById: async (id) => {
    const response = await axios.get(`${BASE_URL}/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get project with details (assignments and activities)
  getProjectDetails: async (id) => {
    const response = await axios.get(`${BASE_URL}/${id}/details`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get project statistics
  getProjectStatistics: async (id) => {
    const response = await axios.get(`${BASE_URL}/${id}/statistics`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get all projects statistics (dashboard)
  getAllProjectsStatistics: async () => {
    const response = await axios.get(`${BASE_URL}/statistics`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get projects with assignments
  getProjectsWithAssignments: async () => {
    const response = await axios.get(`${BASE_URL}/with-assignments`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get projects by status
  getProjectsByStatus: async (status) => {
    const response = await axios.get(`${BASE_URL}/by-status/${status}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Create project
  createProject: async (project) => {
    const response = await axios.post(BASE_URL, project, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Update project
  updateProject: async (id, project) => {
    const response = await axios.put(`${BASE_URL}/${id}`, project, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Delete project
  deleteProject: async (id) => {
    const response = await axios.delete(`${BASE_URL}/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Get project assignments
  getProjectAssignments: async (projectId) => {
    const response = await axios.get(`${BASE_URL}/${projectId}/assignments`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },

  // Assign employee to project
  assignEmployee: async (projectId, assignment) => {
    const response = await axios.post(
      `${BASE_URL}/${projectId}/assignments`,
      assignment,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  // Update assignment
  updateAssignment: async (id, assignment) => {
    const response = await axios.put(
      `${BASE_URL}/assignments/${id}`,
      assignment,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  // Remove assignment
  removeAssignment: async (id) => {
    const response = await axios.delete(`${BASE_URL}/assignments/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  },
};

export default ProjectService;
