import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/http-headers";

export const getUserById = async (id) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/users/${id}`, {
            method: "GET",
            headers: getAuthHeaders(),
        });
        if (!response.ok) throw new Error("Error fetching user");
        return await response.json();
    } catch (error) {
        console.error("Error in getUserById:", error);
        throw error;
    }
};

export const updateUser = async (id, userData) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/api/users/${id}`, {
            method: "PUT",
            headers: {
                ...getAuthHeaders(),
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });
        if (!response.ok) throw new Error("Error updating user");
        return await response.json();
    } catch (error) {
        console.error("Error in updateUser:", error);
        throw error;
    }
};

export const login = async (email, password) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || "Error during login");
        }
        return await response.json();
    } catch (error) {
        // Rethrow with the response if available, to be handled by the caller
        throw error;
    }
};

export const changePassword = async (currentPassword, newPassword) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/auth/change-password`, {
             method: "PUT",
             headers: {
                 ...getAuthHeaders(),
                 "Content-Type": "application/json",
             },
             body: JSON.stringify({ currentPassword, newPassword }),
         });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || "Error changing password");
        }
        return await response.json(); // Usually returns explicit message string or object
    } catch (error) {
        console.error("Error in changePassword:", error);
        throw error;
    }
};

export const changePasswordAdmin = async (id, newPassword) => {
    try {
        const response = await fetch(`${API_CONFIG.BASE_URL}/auth/change-password-admin`, {
             method: "PUT",
             headers: {
                 ...getAuthHeaders(),
                 "Content-Type": "application/json",
             },
             body: JSON.stringify({ id, newPassword }),
         });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || "Error changing password (Admin)");
        }
        return await response.json();
    } catch (error) {
        console.error("Error in changePasswordAdmin:", error);
        throw error;
    }
};
