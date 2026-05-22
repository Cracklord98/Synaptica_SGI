import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import ConfigContext from "../context/ConfigContext";

export const ConfigProvider = ({ children }) => {
  const [config, setConfig] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isReforma2026, setIsReforma2026] = useState(true);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        // Obtener token con el nombre correcto
        const token = localStorage.getItem("authToken");
        if (!token) {
          console.log("No token found, skipping config fetch");
          setIsLoading(false);
          return;
        }

        // Usar axios directamente con la URL relativa ya que la baseURL está configurada
        const response = await axios.get("/api/config", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = response.data;
        const transformedData = {
          weeklyExtraHoursLimit: data.weeklyExtraHoursLimit,
          diurnalMultiplier: data.diurnalMultiplier,
          nocturnalMultiplier: data.nocturnalMultiplier,
          diurnalHolidayMultiplier: data.diurnalHolidayMultiplier,
          nocturnalHolidayMultiplier: data.nocturnalHolidayMultiplier,
          diurnalStart: data.diurnalStart,
          diurnalEnd: data.diurnalEnd,
        };

        console.log("Datos transformados:", transformedData);
        setConfig(transformedData);
      } catch (error) {
        console.error("Error fetching configuration:", error);
        // No mostrar error si no hay token, simplemente continuar sin configuración
        if (error.response?.status !== 401) {
          console.error("Config fetch failed:", error.message);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchConfig();
  }, []);

  if (isLoading) {
    return <div>Loading configuration...</div>;
  }

  return (
    <ConfigContext.Provider
      value={{ config, setConfig, isReforma2026, setIsReforma2026 }}
    >
      {children}
    </ConfigContext.Provider>
  );
};

ConfigProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
