const getApiBaseUrl = () => {
  // En Docker, priorizar VITE_API_BASE_URL
  const dockerApiUrl = import.meta.env.VITE_API_BASE_URL;

  // Verificar si estamos usando configuración local
  const useLocal = import.meta.env.VITE_API_USE_LOCAL === "true";
  const localApiUrl = import.meta.env.VITE_API_BASE_URL_LOCAL;

  if (useLocal && localApiUrl) {
    console.log("API_CONFIG: Using local URL:", localApiUrl);
    return localApiUrl;
  }

  if (dockerApiUrl) {
    console.log("API_CONFIG: Using Docker URL:", dockerApiUrl);
    return dockerApiUrl;
  }

  // Fallback para desarrollo local
  const fallbackUrl = "http://localhost:7086";
  console.log("API_CONFIG: Using fallback URL:", fallbackUrl);
  return fallbackUrl;
};

export const API_BASE_URL = getApiBaseUrl();

export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
};

export const getAuthHeaders = () => {
  const token = localStorage.getItem("authToken");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};
