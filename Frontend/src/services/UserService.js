import axios from "axios";

export const UserService = {
  login: async (email, password) => {
    try {
      // === DEBUGGING ===
      console.log("=== LOGIN DEBUG ===");
      console.log("Current origin:", window.location.origin);
      console.log("Axios baseURL:", axios.defaults.baseURL);
      console.log("Request payload:", { email, password: "***" });

      const response = await axios.post("/auth/login", {
        email,
        password,
      });

      // Más debugging
      console.log("Response status:", response.status);
      console.log("Response data:", response.data);

      const data = response.data;

      localStorage.setItem("authToken", data.token);
      localStorage.setItem("id", data.id);
      localStorage.setItem("role", data.role);

      return data;
    } catch (error) {
      console.error("Login error:", error);
      console.error("Error type:", error.constructor.name);
      console.error("Error message:", error.message);
      if (error.response) {
        console.error("Response data:", error.response.data);
        console.error("Response status:", error.response.status);
      }
      throw error;
    }
  },

  changePassword: async (currentPassword, newPassword) => {
    try {
      const response = await axios.put("/auth/change-password", {
        currentPassword,
        newPassword,
      });

      return response.data;
    } catch (error) {
      console.error("Error changing password:", error);
      throw error;
    }
  },

  changePasswordAdmin: async (userId, newPassword) => {
    try {
      const response = await axios.put("/auth/change-password-admin", {
        userId,
        newPassword,
      });

      return response.data;
    } catch (error) {
      console.error("Error changing password (admin):", error);
      throw error;
    }
  },

  logout: async () => {
    try {
      await axios.post("/auth/logout");

      localStorage.removeItem("authToken");
      localStorage.removeItem("id");
      localStorage.removeItem("role");
    } catch (error) {
      console.error("Error during logout:", error);
      // Limpiar localStorage aunque haya error
      localStorage.removeItem("authToken");
      localStorage.removeItem("id");
      localStorage.removeItem("role");
      throw error;
    }
  },
};

export const logout = async () => {
  try {
    await axios.post("/auth/logout");

    localStorage.removeItem("authToken");
    localStorage.removeItem("id");
    localStorage.removeItem("role");

    return true;
  } catch (error) {
    console.error("Logout error:", error);
    // Limpiar localStorage aunque haya error
    localStorage.removeItem("authToken");
    localStorage.removeItem("id");
    localStorage.removeItem("role");
    throw error;
  }
};
