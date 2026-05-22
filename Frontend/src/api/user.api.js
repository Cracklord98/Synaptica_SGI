import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const getUserById = async (id) => {
    try {
        const response = await axios.get(`${API_CONFIG.BASE_URL}/api/users/${id}`, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in getUserById:", error);
        throw error;
    }
};

export const updateUser = async (id, userData) => {
    try {
        const response = await axios.put(`${API_CONFIG.BASE_URL}/api/users/${id}`, userData, {
            headers: getAuthHeaders(),
        });
        return response.data;
    } catch (error) {
        console.error("Error in updateUser:", error);
        throw error;
    }
};

export const uploadProfilePhoto = async (id, file) => {
    try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await axios.post(`${API_CONFIG.BASE_URL}/api/users/${id}/upload-photo`, formData, {
            headers: {
                ...getAuthHeaders(),
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error in uploadProfilePhoto:", error);
        throw error;
    }
};

export const login = async (email, password) => {
    try {
        const response = await axios.post(`${API_CONFIG.BASE_URL}/api/auth/login`, { email, password });
        return response.data;
    } catch (error) {
        throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
};

export const changePassword = async (currentPassword, newPassword) => {
    try {
        const response = await axios.put(`${API_CONFIG.BASE_URL}/api/auth/change-password`, { currentPassword, newPassword }, {
             headers: getAuthHeaders(),
         });
        return response.data;
    } catch (error) {
        console.error("Error in changePassword:", error);
        throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
};

export const changePasswordAdmin = async (id, newPassword) => {
    try {
        const response = await axios.put(`${API_CONFIG.BASE_URL}/api/auth/change-password-admin`, { id, newPassword }, {
             headers: getAuthHeaders(),
         });
        return response.data;
    } catch (error) {
        console.error("Error in changePasswordAdmin:", error);
        throw error.response?.data?.message ? new Error(error.response.data.message) : error;
    }
};
