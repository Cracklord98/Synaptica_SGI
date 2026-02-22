import { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "../context/AuthContext";
import { getUserById } from "../api/user.api";
import { useEffect } from "react";

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem("authToken");
    const role = localStorage.getItem("role");
    const uniqueName = localStorage.getItem("unique_name");

    if (token && role) {
      const decodedToken = jwtDecode(token); // Decodificar el token
      console.log("Token decodificado:", decodedToken);

      // Almacenar el ID del usuario en localStorage si no está presente
      if (!localStorage.getItem("id")) {
        localStorage.setItem("id", decodedToken.id);
      }

      if (decodedToken.unique_name && !uniqueName) {
        localStorage.setItem("unique_name", decodedToken.unique_name);
      }

      const formattedRole = role.replace(/[[\]]/g, "");
      
      // Intentar obtener el nombre completo de diferentes claims comunes
      const fullName = decodedToken.name || 
                      decodedToken.given_name || 
                      decodedToken.family_name ||
                      decodedToken.nickname ||
                      decodedToken.unique_name || 
                      uniqueName;

      return {
        token,
        role: formattedRole,
        uniqueName: uniqueName || decodedToken.unique_name,
        fullName: fullName || "Usuario",
      };
    }
    return null;
  });

  // Fetch full user profile if name is missing or looks like an email
  useEffect(() => {
    const fetchUserProfile = async () => {
      const userId = localStorage.getItem("id");
      if (auth?.token && userId && (!auth.fullName || auth.fullName.includes("@") || auth.fullName === "Usuario")) {
        try {
          const userData = await getUserById(userId);
          if (userData && userData.fullName) {
            setAuth(prev => ({
              ...prev,
              fullName: userData.fullName
            }));
          } else if (userData && (userData.firstName || userData.lastName)) {
            setAuth(prev => ({
              ...prev,
              fullName: `${userData.firstName || ""} ${userData.lastName || ""}`.trim()
            }));
          }
        } catch (error) {
          console.error("Error fetching dynamic user profile:", error);
        }
      }
    };

    fetchUserProfile();
  }, [auth?.token, auth?.fullName]); // Se ejecuta cuando el token o el nombre completo cambian

  const login = ({ token, role }) => {
    const formattedRole = role.replace(/[[\]]/g, "");
    const decodedToken = jwtDecode(token); // Decodificar el token

    // Almacenar el rol y el ID del usuario en localStorage
    localStorage.setItem("authToken", token);
    localStorage.setItem("role", formattedRole);
    localStorage.setItem("id", decodedToken.id);

    // Estrategia para obtener el nombre completo
    const fullName = decodedToken.name || 
                     decodedToken.given_name || 
                     decodedToken.family_name ||
                     decodedToken.nickname ||
                     decodedToken.unique_name || 
                     "Usuario";

    if (decodedToken.unique_name) {
      localStorage.setItem("unique_name", decodedToken.unique_name);
    }
    
    // Guardar nombre completo si lo tenemos (opcional, por ahora lo derivamos del token/state)
    // localStorage.setItem("full_name", fullName);

    setAuth({
      token,
      role: formattedRole,
      uniqueName: decodedToken.unique_name,
      fullName: fullName,
    });
    navigate("/home");
  };

  const logout = () => {
    setAuth(null);
    localStorage.removeItem("authToken");
    localStorage.removeItem("role");
    localStorage.removeItem("id");
    localStorage.removeItem("unique_name");
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
