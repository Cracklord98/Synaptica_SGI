import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";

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
            headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(vacancyData),
        });
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || "Error creating vacancy");
        }
        return await response.json();
    } catch (error) {
        console.error("Error in createVacancy:", error);
        throw error;
    }
};

export const updateVacancy = async (id, vacancyData) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/hr/vacancies/${id}`, {
            method: "PUT",
            headers: {
                ...getAuthHeaders(),
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ ...vacancyData, id }),
        });
        if (!response.ok) {
            const errorText = await response.text().catch(() => "");
            throw new Error(`Error ${response.status}: ${errorText || response.statusText}`);
        }
        return true;
    } catch (error) {
        console.error("Error in updateVacancy:", error);
        throw error;
    }
};

export const deleteVacancy = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/hr/vacancies/${id}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error deleting vacancy");
        return true;
    } catch (error) {
        console.error("Error in deleteVacancy:", error);
        throw error;
    }
};

export const createCandidate = async (candidateData) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/hr/candidates`, {
            method: "POST",
            headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(candidateData),
        });
        if (!response.ok) throw new Error("Error creating candidate");
        return await response.json();
    } catch (error) {
        console.error("Error in createCandidate:", error);
        throw error;
    }
};

export const updateCandidate = async (id, candidateData) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/hr/candidates/${id}`, {
            method: "PUT",
            headers: {
                ...getAuthHeaders(),
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ ...candidateData, id }),
        });
        if (!response.ok) {
            const errorText = await response.text().catch(() => "");
            throw new Error(`Error ${response.status}: ${errorText || response.statusText}`);
        }
        return true;
    } catch (error) {
        console.error("Error in updateCandidate:", error);
        throw error;
    }
};

export const deleteCandidate = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/hr/candidates/${id}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error deleting candidate");
        return true;
    } catch (error) {
        console.error("Error in deleteCandidate:", error);
        throw error;
    }
};
