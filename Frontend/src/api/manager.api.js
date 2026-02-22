import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";

export const findManager = async (managerId) => {
  try {
    const url = managerId === "all" 
      ? `${API_CONFIG.BASE_URL}/api/Manager`
      : `${API_CONFIG.BASE_URL}/api/Manager/${managerId}`;
      
    const response = await fetch(url, {
      method: "GET",
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      const errorMessage = `Error ${response.status}: ${response.statusText}`;
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching managers:", error.message);
    throw error;
  }
};
