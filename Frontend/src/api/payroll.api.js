import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const getPayrollStats = async () => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/payroll/stats`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getPayrollStats:", error);
        throw error;
    }
};

export const getPayrollPeriods = async () => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/payroll/periods`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getPayrollPeriods:", error);
        throw error;
    }
};
