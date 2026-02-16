import { useState } from "react";
import { useAuth } from "../../../hooks/useAuth";
import { API_CONFIG } from "../../../environments/api.config";
import { getAuthHeaders } from "../../../environments/http-headers";
import "./SolicitudCompensacionForm.scss";

const initialState = {
  workDate: "",
  requestedCompensationDate: "",
  justification: "",
};

export default function SolicitudCompensacionForm() {
  const { getEmployeeIdFromToken } = useAuth();
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");
    
    try {
      const employeeId = getEmployeeIdFromToken();
      if (!employeeId) {
        setError("No se pudo identificar al usuario autenticado.");
        setLoading(false);
        return;
      }

      const response = await fetch(`${API_CONFIG.BASE_URL}/api/CompensationRequest`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          employeeId: parseInt(employeeId),
          workDate: form.workDate,
          requestedCompensationDate: form.requestedCompensationDate,
          justification: form.justification || null,
          status: "Pendiente"
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Error al enviar la solicitud");
      }

      setSuccess("Solicitud enviada correctamente.");
      setForm(initialState);
    } catch (err) {
      console.error("Error submitting compensation request:", err);
      setError(
        err.message || "Error al enviar la solicitud. Verifique los datos e intente nuevamente.",
      );
    } finally {
      setLoading(false);
    }
  };

  const employeeId = getEmployeeIdFromToken();

  return (
    <form onSubmit={handleSubmit} className="compensation-form">
      <h2>Solicitar día de compensación</h2>
      <p className="form-description">
        Complete el formulario para solicitar un día de compensación por trabajo en domingo o festivo.
      </p>
      
      <label>
        Fecha trabajada (domingo/festivo)
        <input
          name="workDate"
          type="date"
          value={form.workDate}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Día solicitado como compensación
        <input
          name="requestedCompensationDate"
          type="date"
          value={form.requestedCompensationDate}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Justificación o comentario (opcional)
        <textarea
          name="justification"
          value={form.justification}
          onChange={handleChange}
          rows={4}
          placeholder="Describa brevemente el motivo del trabajo en día no laboral..."
        />
      </label>
      <button type="submit" disabled={loading || !employeeId}>
        {loading ? "Enviando..." : "Solicitar Día de Compensación"}
      </button>
      {success && <div className="success-msg">{success}</div>}
      {error && <div className="error-msg">{error}</div>}
      {!employeeId && (
        <div className="error-msg">
          No se pudo identificar al usuario autenticado.
        </div>
      )}
    </form>
  );
}
