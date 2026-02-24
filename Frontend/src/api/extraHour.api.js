import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";
import axios from "axios";

export const addExtraHour = async (extraHour) => {
  try {
    const response = await axios.post(`${API_CONFIG.BASE_URL}/api/extra-hour`, extraHour, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error("Error al agregar horas extra:", error.message);
    throw error.response?.data?.error ? new Error(error.response.data.error) : error;
  }
};

export const approveExtraHour = async (registry) => {
  try {
    const response = await axios.patch(
      `${API_CONFIG.BASE_URL}/api/extra-hour/${registry}/approve`,
      {},
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error("Error al aprobar el registro:", error);
    throw error;
  }
};

export const calculateExtraHour = async (extraHourData) => {
  try {
    const response = await axios.post(
      `${API_CONFIG.BASE_URL}/api/extra-hour/calculate`,
      {
        Date: extraHourData.date,
        StartTime: extraHourData.startTime,
        EndTime: extraHourData.endTime,
      },
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error("Error al calcular horas extras:", error);
    throw error.response?.data?.error ? new Error(error.response.data.error) : error;
  }
};

export const deleteExtraHour = async (registry) => {
  try {
    await axios.delete(`${API_CONFIG.BASE_URL}/api/extra-hour/${registry}`, {
      headers: getAuthHeaders(),
    });
  } catch (error) {
    console.error("Error al eliminar el registro:", error);
    throw error;
  }
};

export const findAllExtraHours = async (startDate = null, endDate = null) => {
  try {
    const token = localStorage.getItem("authToken");
    if (!token) {
      console.error("Token no encontrado en localStorage");
      return;
    }

    let url = `${API_CONFIG.BASE_URL}/api/extra-hour/all-employees-extra-hours`;

    if (startDate && endDate) {
      url += `?startDate=${startDate}&endDate=${endDate}`;
    }

    const response = await axios.get(url, {
      headers: getAuthHeaders(),
    });

    return response.data.map((record) => {
      if (record.extraHour && record.employee) {
        return {
          ...record.extraHour,
          ...record.employee,
        };
      }
      return record;
    });
  } catch (error) {
    console.error("Error al obtener todas las horas extras:", error);
    throw error;
  }
};

export const findExtraHour = async (identifier, type = "id") => {
  try {
    const url =
      type === "id"
        ? `${API_CONFIG.BASE_URL}/api/extra-hour/id/${identifier}`
        : `${API_CONFIG.BASE_URL}/api/extra-hour/registry/${identifier}`;

    const response = await axios.get(url, {
      headers: getAuthHeaders(),
    });

    return response.data;
  } catch (error) {
    console.error("Error en findExtraHour:", error);
    throw error;
  }
};

export const findExtraHourByDateRange = async (startDate, endDate) => {
  try {
    const response = await axios.get(
      `${API_CONFIG.BASE_URL}/api/extra-hour/date-range-with-employee?startDate=${startDate}&endDate=${endDate}`,
      { headers: getAuthHeaders() }
    );

    return response.data.map((record) => {
      if (record.extraHour && record.employee) {
        return {
          ...record.extraHour,
          ...record.employee,
        };
      }
      return record;
    });
  } catch (error) {
    console.error("Error al buscar fecha:", error);
    throw error;
  }
};

export const findExtraHoursByManager = async (
  startDate = null,
  endDate = null
) => {
  try {
    let url = `${API_CONFIG.BASE_URL}/api/extra-hour/manager/employees-extra-hours`;

    if (startDate && endDate) {
      url += `?startDate=${startDate}&endDate=${endDate}`;
    }

    const response = await axios.get(url, {
      headers: getAuthHeaders(),
    });

    return response.data.map((record) => {
      if (record.extraHour && record.employee) {
        return {
          ...record.extraHour,
          ...record.employee,
        };
      }
      return record;
    });
  } catch (error) {
    console.error("Error al obtener horas extras de empleados:", error);
    throw error;
  }
};

export const findManagerEmployeesExtraHours = async (
  startDate = null,
  endDate = null
) => {
  try {
    if ((startDate && !endDate) || (!startDate && endDate)) {
      throw new Error("Debes proporcionar ambas fechas o ninguna");
    }

    const endpoint = new URL(
      `${API_CONFIG.BASE_URL}/api/extra-hour/manager/employees-extra-hours`
    );

    if (startDate && endDate) {
      endpoint.searchParams.append("startDate", startDate);
      endpoint.searchParams.append("endDate", endDate);
    }

    const response = await axios.get(endpoint.toString(), {
      headers: getAuthHeaders(),
    });

    return response.data;
  } catch (error) {
    console.error(
      "[ExtraHourService] Error en findManagerEmployeesExtraHours:",
      error
    );
    throw error.response?.data?.message ? new Error(error.response.data.message) : error;
  }
};

export const updateExtraHour = async (registry, updatedValues) => {
  try {
    const response = await axios.put(
      `${API_CONFIG.BASE_URL}/api/extra-hour/${registry}`,
      updatedValues,
      { headers: getAuthHeaders() }
    );

    return response.data;
  } catch (error) {
    console.error("Error al actualizar las horas extra:", error);
    throw error;
  }
};
