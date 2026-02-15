import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/http-headers";

export const getAllVacancies = async () => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/hr/vacancies`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching vacancies");
        return await response.json();
    } catch (error) {
        console.error("Error in getAllVacancies:", error);
        throw error;
    }
};

export const getAllCandidates = async () => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/hr/candidates`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching candidates");
        return await response.json();
    } catch (error) {
        console.error("Error in getAllCandidates:", error);
        throw error;
    }
};

export const createVacancy = async (vacancyData) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/hr/vacancies`, {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(vacancyData),
        });
        if (!response.ok) throw new Error("Error creating vacancy");
        return await response.json();
    } catch (error) {
        console.error("Error in createVacancy:", error);
        throw error;
    }
};

export const createCandidate = async (candidateData) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/hr/candidates`, {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(candidateData),
        });
        if (!response.ok) throw new Error("Error creating candidate");
        return await response.json();
    } catch (error) {
        console.error("Error in createCandidate:", error);
        throw error;
    }
};
