import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const getAllProspects = async () => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/marketing/prospects`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getAllProspects:", error);
        throw error;
    }
};

export const createProspect = async (prospectData) => {
    try {
        const response = await axios.post(`${API_CONFIG.BASE_URL}/api/marketing/prospects`, prospectData, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in createProspect:", error);
        throw error.response?.data ? new Error(typeof error.response.data === 'string' ? error.response.data : error.message) : error;
    }
};

export const updateProspect = async (id, prospectData) => {
    try {
        await axios.put(`${API_CONFIG.BASE_URL}/api/marketing/prospects/${id}`, { ...prospectData, id }, {
            headers: getAuthHeaders(),
        });
        return true;
    } catch (error) {
        console.error("Error in updateProspect:", error);
        throw error;
    }
};

export const deleteProspect = async (id) => {
    try {
        await axios.delete(`${API_CONFIG.BASE_URL}/api/marketing/prospects/${id}`, {
            headers: getAuthHeaders(),
        });
        return true;
    } catch (error) {
        console.error("Error in deleteProspect:", error);
        throw error;
    }
};

// ========== Marketing Channels ==========

export const getAllChannels = async () => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/marketing/channels`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getAllChannels:", error);
        throw error;
    }
};

export const createChannel = async (data) => {
    try {
        const response = await axios.post(`${API_CONFIG.BASE_URL}/api/marketing/channels`, data, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in createChannel:", error);
        throw error;
    }
};

export const updateChannel = async (id, data) => {
    try {
        const response = await axios.put(`${API_CONFIG.BASE_URL}/api/marketing/channels/${id}`, data, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in updateChannel:", error);
        throw error;
    }
};

export const deleteChannel = async (id) => {
    try {
        await axios.delete(`${API_CONFIG.BASE_URL}/api/marketing/channels/${id}`, {
            headers: getAuthHeaders(),
        });
        return true;
    } catch (error) {
        console.error("Error in deleteChannel:", error);
        throw error;
    }
};

// ========== Marketing Investments ==========

export const getAllInvestments = async (year, month) => {
    try {
        let url = `${API_CONFIG.BASE_URL}/api/marketing/investments`;
        const params = new URLSearchParams();
        if (year) params.append("year", year);
        if (month) params.append("month", month);
        if (params.toString()) url += `?${params.toString()}`;

        const response = await axios.get(url, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getAllInvestments:", error);
        throw error;
    }
};

export const getInvestmentSummary = async (year) => {
    try {
        let url = `${API_CONFIG.BASE_URL}/api/marketing/investments/summary`;
        if (year) url += `?year=${year}`;

        const response = await axios.get(url, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getInvestmentSummary:", error);
        throw error;
    }
};

// ========== Marketing Cases (Success Stories) ==========

export const getAllCases = async () => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/marketing/cases`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getAllCases:", error);
        throw error;
    }
};

export const createCase = async (data) => {
    try {
        const response = await axios.post(`${API_CONFIG.BASE_URL}/api/marketing/cases`, data, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in createCase:", error);
        throw error;
    }
};

export const updateCase = async (id, data) => {
    try {
        const response = await axios.put(`${API_CONFIG.BASE_URL}/api/marketing/cases/${id}`, data, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in updateCase:", error);
        throw error;
    }
};

export const deleteCase = async (id) => {
    try {
        await axios.delete(`${API_CONFIG.BASE_URL}/api/marketing/cases/${id}`, {
            headers: getAuthHeaders(),
        });
        return true;
    } catch (error) {
        console.error("Error in deleteCase:", error);
        throw error;
    }
};
