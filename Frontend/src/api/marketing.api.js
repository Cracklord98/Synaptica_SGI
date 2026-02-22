import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";

export const getAllProspects = async () => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/prospects`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching prospects");
        return await response.json();
    } catch (error) {
        console.error("Error in getAllProspects:", error);
        throw error;
    }
};

export const createProspect = async (prospectData) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/prospects`, {
            method: "POST",
            headers: {
                ...getAuthHeaders(),
                "Content-Type": "application/json",
            },
            body: JSON.stringify(prospectData),
        });
        if (!response.ok) {
            const txt = await response.text();
            throw new Error(txt || "Error creating prospect");
        }
        return JSON.parse(await response.text());
    } catch (error) {
        console.error("Error in createProspect:", error);
        throw error;
    }
};

export const updateProspect = async (id, prospectData) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/prospects/${id}`, {
            method: "PUT",
            headers: {
                ...getAuthHeaders(),
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ ...prospectData, id }),
        });
        if (!response.ok) {
            const errorText = await response.text().catch(() => "");
            console.error("Update prospect failed:", response.status, errorText);
            throw new Error(`Error ${response.status}: ${errorText || response.statusText}`);
        }
        // PUT returns NoContent (204), so no JSON body
        return true;
    } catch (error) {
        console.error("Error in updateProspect:", error);
        throw error;
    }
};

export const deleteProspect = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/prospects/${id}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error deleting prospect");
        return true;
    } catch (error) {
        console.error("Error in deleteProspect:", error);
        throw error;
    }
};

// ========== Marketing Channels ==========

export const getAllChannels = async () => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/channels`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching channels");
        return await response.json();
    } catch (error) {
        console.error("Error in getAllChannels:", error);
        throw error;
    }
};

export const createChannel = async (data) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/channels`, {
            method: "POST",
            headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Error creating channel");
        return await response.json();
    } catch (error) {
        console.error("Error in createChannel:", error);
        throw error;
    }
};

export const updateChannel = async (id, data) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/channels/${id}`, {
            method: "PUT",
            headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Error updating channel");
        return await response.json();
    } catch (error) {
        console.error("Error in updateChannel:", error);
        throw error;
    }
};

export const deleteChannel = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/channels/${id}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error deleting channel");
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

        const response = await fetch(url, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching investments");
        return await response.json();
    } catch (error) {
        console.error("Error in getAllInvestments:", error);
        throw error;
    }
};

export const getInvestmentSummary = async (year) => {
    try {
        let url = `${API_CONFIG.BASE_URL}/api/marketing/investments/summary`;
        if (year) url += `?year=${year}`;

        const response = await fetch(url, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching investment summary");
        return await response.json();
    } catch (error) {
        console.error("Error in getInvestmentSummary:", error);
        throw error;
    }
};

// ========== Marketing Cases (Success Stories) ==========

export const getAllCases = async () => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/cases`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching cases");
        return await response.json();
    } catch (error) {
        console.error("Error in getAllCases:", error);
        throw error;
    }
};

export const createCase = async (data) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/cases`, {
            method: "POST",
            headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Error creating case");
        return await response.json();
    } catch (error) {
        console.error("Error in createCase:", error);
        throw error;
    }
};

export const updateCase = async (id, data) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/cases/${id}`, {
            method: "PUT",
            headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Error updating case");
        return await response.json();
    } catch (error) {
        console.error("Error in updateCase:", error);
        throw error;
    }
};

export const deleteCase = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/marketing/cases/${id}`, {
            method: "DELETE",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error deleting case");
        return true;
    } catch (error) {
        console.error("Error in deleteCase:", error);
        throw error;
    }
};
