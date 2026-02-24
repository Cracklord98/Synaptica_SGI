import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const findManager = async (managerId) => {
  try {
    const url = managerId === "all" 
      ? `${API_CONFIG.BASE_URL}/api/Manager`
      : `${API_CONFIG.BASE_URL}/api/Manager/${managerId}`;
      
    const response = await axios.get(url, {
      headers: getAuthHeaders(),
    });

    return response.data;
  } catch (error) {
    console.error("Error fetching managers:", error.message);
    throw error;
  }
};
