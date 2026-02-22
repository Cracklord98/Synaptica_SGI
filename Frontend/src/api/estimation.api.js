import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";

export const getAllEstimations = async () => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/estimation`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching estimations");
        return await response.json();
    } catch (error) {
        console.error("Error in getAllEstimations:", error);
        throw error;
    }
};

export const getEstimationsByProject = async (projectId) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/estimation/project/${projectId}`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching project estimations");
        return await response.json();
    } catch (error) {
        console.error("Error in getEstimationsByProject:", error);
        throw error;
    }
};

export const createEstimation = async (estimation) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/estimation`, {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(estimation),
        });
        if (!response.ok) throw new Error("Error creating estimation");
        return await response.json();
    } catch (error) {
        console.error("Error in createEstimation:", error);
        throw error;
    }
};

export const deleteEstimation = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/estimation/${id}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error deleting estimation");
        return true;
    } catch (error) {
        console.error("Error in deleteEstimation:", error);
        throw error;
    }
};
