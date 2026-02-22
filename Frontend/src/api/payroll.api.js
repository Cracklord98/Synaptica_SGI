import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";

export const getPayrollStats = async () => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/payroll/stats`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching payroll stats");
        return await response.json();
    } catch (error) {
        console.error("Error in getPayrollStats:", error);
        throw error;
    }
};

export const getPayrollPeriods = async () => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/payroll/periods`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching payroll periods");
        return await response.json();
    } catch (error) {
        console.error("Error in getPayrollPeriods:", error);
        throw error;
    }
};
