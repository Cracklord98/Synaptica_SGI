import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const updateConfig = async (configData) => {
  try {
    const response = await axios.put(`${API_CONFIG.BASE_URL}/api/config`, configData, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error("Error en updateConfig:", error);
    throw error.response?.data?.message ? new Error(error.response.data.message) : error;
  }
};
