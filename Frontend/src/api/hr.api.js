import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const getAllVacancies = async () => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/hr/vacancies`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getAllVacancies:", error);
        throw error;
    }
};

export const getAllCandidates = async () => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/hr/candidates`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getAllCandidates:", error);
        throw error;
    }
};

export const getVacancyById = async (id) => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/hr/vacancies/${id}`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getVacancyById:", error);
        throw error;
    }
};

export const getCandidatesByVacancy = async (vacancyId) => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/hr/vacancies/${vacancyId}/candidates`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getCandidatesByVacancy:", error);
        throw error;
    }
};

export const createVacancy = async (vacancyData) => {
    try {
        const response = await axios.post(`${API_CONFIG.BASE_URL}/api/hr/vacancies`, vacancyData, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in createVacancy:", error);
        throw error.response?.data ? new Error(typeof error.response.data === 'string' ? error.response.data : error.message) : error;
    }
};

export const updateVacancy = async (id, vacancyData) => {
    try {
        await axios.put(`${API_CONFIG.BASE_URL}/api/hr/vacancies/${id}`, { ...vacancyData, id }, {
            headers: getAuthHeaders(),
        });
        return true;
    } catch (error) {
        console.error("Error in updateVacancy:", error);
        throw error;
    }
};

export const deleteVacancy = async (id) => {
    try {
        await axios.delete(`${API_CONFIG.BASE_URL}/api/hr/vacancies/${id}`, {
            headers: getAuthHeaders(),
        });
        return true;
    } catch (error) {
        console.error("Error in deleteVacancy:", error);
        throw error;
    }
};

export const createCandidate = async (candidateData) => {
    try {
        const response = await axios.post(`${API_CONFIG.BASE_URL}/api/hr/candidates`, candidateData, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in createCandidate:", error);
        throw error;
    }
};

export const updateCandidate = async (id, candidateData) => {
    try {
        await axios.put(`${API_CONFIG.BASE_URL}/api/hr/candidates/${id}`, { ...candidateData, id }, {
            headers: getAuthHeaders(),
        });
        return true;
    } catch (error) {
        console.error("Error in updateCandidate:", error);
        throw error;
    }
};

export const deleteCandidate = async (id) => {
    try {
        await axios.delete(`${API_CONFIG.BASE_URL}/api/hr/candidates/${id}`, {
            headers: getAuthHeaders(),
        });
        return true;
    } catch (error) {
        console.error("Error in deleteCandidate:", error);
        throw error;
    }
};
