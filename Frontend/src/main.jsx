import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.scss";
import axios from "axios";
import { API_BASE_URL } from "./environments/api.config";

// Configurar axios baseURL basado en el entorno
axios.defaults.baseURL = API_BASE_URL;
axios.defaults.headers.common["Content-Type"] = "application/json";
console.log("Axios configured with baseURL:", axios.defaults.baseURL);

// Interceptor para agregar token automáticamente
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Interceptor para manejar errores de autenticación
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Error de axios:", error);
    // No redirigir si el error es de login o si ya estamos en una página de login
    const isLoginRequest = error.config?.url?.includes("/auth/login");
    const isLoginPage =
      window.location.pathname === "/" || window.location.pathname === "/login";

    if (error.response?.status === 401 && !isLoginRequest && !isLoginPage) {
      console.warn("401 detected. Token might be invalid or expired.");
      // Comentar la redirección temporalmente para depuración si es necesario,
      // pero el comportamiento correcto es desloguear.
      // localStorage.removeItem("authToken");
      // window.location.href = "/login";
      
      // Intentar limpiar todo para evitar bucles si el token está corrupto
      localStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
