import { API_CONFIG } from "../environments/api.config";
import { getAuthHeaders } from "../environments/api.config";
import axios from "axios";

/**
 * Obtiene la última evaluación registrada para un empleado específico.
 * @param {number|string} employeeId - ID del empleado
 * @returns {Promise<Object>} Datos de la evaluación
 */
export const getLatestEvaluationForEmployee = async (employeeId) => {
  try {
    const response = await axios.get(
      `${API_CONFIG.BASE_URL}/api/evaluations/employee/${employeeId}/latest`,
      {
        headers: getAuthHeaders(),
      }
    );
    return response.data;
  } catch (error) {
    // Si no tiene evaluación previa (404), retornamos null en lugar de lanzar error
    if (error.response?.status === 404) {
      return null;
    }
    console.error(`Error al obtener última evaluación del empleado ${employeeId}:`, error.message);
    throw error;
  }
};

/**
 * Guarda o actualiza una evaluación de desempeño para un empleado.
 * @param {Object} evaluationData - Datos de la evaluación a guardar
 * @returns {Promise<Object>} Respuesta del servidor con la evaluación guardada
 */
export const saveEmployeeEvaluation = async (evaluationData) => {
  try {
    // Ajustar nombres de propiedades para que coincidan con la capitalización del backend (.NET PascalCase)
    const formattedData = {
      EmployeeId: Number(evaluationData.employeeId),
      EvaluatorId: evaluationData.evaluatorId ? Number(evaluationData.evaluatorId) : 1,
      Period: evaluationData.period || "Annual 2026",
      Performance: evaluationData.performance || "medium",
      Potential: evaluationData.potential || "medium",
      TechnicalSkillScore: Number(evaluationData.technicalSkillScore ?? 0),
      SoftSkillScore: Number(evaluationData.softSkillScore ?? 0),
      LeadershipScore: Number(evaluationData.leadershipScore ?? 0),
      EngagementScore: Number(evaluationData.engagementScore ?? 0),
      Strengths: evaluationData.strengths || "",
      Opportunities: evaluationData.opportunities || "",
      RiskLevel: evaluationData.riskLevel || "low",
      Comments: evaluationData.comments || "",
    };

    const response = await axios.post(
      `${API_CONFIG.BASE_URL}/api/evaluations`,
      formattedData,
      {
        headers: getAuthHeaders(),
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error al guardar evaluación de desempeño:", error);
    throw error.response?.data?.error ? new Error(error.response.data.error) : error;
  }
};
