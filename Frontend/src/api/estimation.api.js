import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const getAllEstimations = async () => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/estimation`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getAllEstimations:", error);
        throw error;
    }
};

export const getEstimationsByProject = async (projectId) => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/estimation/project/${projectId}`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getEstimationsByProject:", error);
        throw error;
    }
};

export const createEstimation = async (estimation) => {
    try {
        const response = await axios.post(`${API_CONFIG.BASE_URL}/api/estimation`, estimation, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in createEstimation:", error);
        throw error;
    }
};

export const deleteEstimation = async (id) => {
    try {
        await axios.delete(`${API_CONFIG.BASE_URL}/api/estimation/${id}`, {
            headers: getAuthHeaders(),
        });
        return true;
    } catch (error) {
        console.error("Error in deleteEstimation:", error);
        throw error;
    }
};
