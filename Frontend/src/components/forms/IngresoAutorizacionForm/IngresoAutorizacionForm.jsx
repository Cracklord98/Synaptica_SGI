import { useState } from "react";
import axios from "axios";
import {
  Shield,
  User,
  Calendar,
  Clock,
  FileText,
  UserCheck,
  Mail,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import "./IngresoAutorizacionForm.scss";

const initialState = {
  employeeName: "",
  date: "",
  estimatedEntryTime: "",
  estimatedExitTime: "",
  taskDescription: "",
  managerName: "",
  managerEmail: "",
};

export default function IngresoAutorizacionForm() {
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
      await axios.post("/api/IngresoAutorizacion", form);
      setSuccess("Solicitud de autorización enviada correctamente al manager.");
      setForm(initialState);
    } catch (err) {
      setError(
        "Error al enviar la autorización. Verifique los datos e intente nuevamente.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ingreso-auth-container">
      <div className="ingreso-auth-card">
        {/* Header */}
        <div className="ingreso-auth-header">
          <div className="ingreso-auth-header__icon">
            <Shield size={28} />
          </div>
          <div className="ingreso-auth-header__text">
            <h1>Control de Acceso</h1>
            <p>Solicitud de ingreso en día de descanso obligatorio</p>
          </div>
        </div>

        {/* Info Banner */}
        <div className="ingreso-auth-info">
          <AlertCircle size={16} />
          <span>
            Complete el formulario para solicitar autorización de ingreso. Se
            enviará un correo al manager para su aprobación.
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="ingreso-auth-form">
          {/* Employee Section */}
          <div className="form-section">
            <h3 className="form-section__title">
              <User size={16} />
              Información del Empleado
            </h3>

            <div className="form-field">
              <label htmlFor="employeeName">
                <User size={14} />
                Nombre completo
              </label>
              <input
                id="employeeName"
                name="employeeName"
                value={form.employeeName}
                onChange={handleChange}
                placeholder="Ingrese el nombre completo"
                required
              />
            </div>
          </div>

          {/* Schedule Section */}
          <div className="form-section">
            <h3 className="form-section__title">
              <Calendar size={16} />
              Fecha y Horario
            </h3>

            <div className="form-field">
              <label htmlFor="date">
                <Calendar size={14} />
                Fecha de ingreso
              </label>
              <input
                id="date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="estimatedEntryTime">
                  <Clock size={14} />
                  Hora de entrada
                </label>
                <input
                  id="estimatedEntryTime"
                  name="estimatedEntryTime"
                  type="time"
                  value={form.estimatedEntryTime}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="estimatedExitTime">
                  <Clock size={14} />
                  Hora de salida
                </label>
                <input
                  id="estimatedExitTime"
                  name="estimatedExitTime"
                  type="time"
                  value={form.estimatedExitTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Task Section */}
          <div className="form-section">
            <h3 className="form-section__title">
              <FileText size={16} />
              Descripción de la Labor
            </h3>

            <div className="form-field">
              <label htmlFor="taskDescription">
                <FileText size={14} />
                Motivo del ingreso
              </label>
              <textarea
                id="taskDescription"
                name="taskDescription"
                value={form.taskDescription}
                onChange={handleChange}
                placeholder="Describa brevemente la labor a realizar"
                rows={3}
                required
              />
            </div>
          </div>

          {/* Manager Section */}
          <div className="form-section">
            <h3 className="form-section__title">
              <UserCheck size={16} />
              Aprobación del Manager
            </h3>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="managerName">
                  <UserCheck size={14} />
                  Nombre del manager
                </label>
                <input
                  id="managerName"
                  name="managerName"
                  value={form.managerName}
                  onChange={handleChange}
                  placeholder="Nombre del manager"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="managerEmail">
                  <Mail size={14} />
                  Email del manager
                </label>
                <input
                  id="managerEmail"
                  name="managerEmail"
                  type="email"
                  value={form.managerEmail}
                  onChange={handleChange}
                  placeholder="correo@empresa.com"
                  required
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`submit-btn ${loading ? "loading" : ""}`}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="spin-icon" />
                Enviando solicitud...
              </>
            ) : (
              <>
                <Send size={18} />
                Enviar Solicitud de Autorización
              </>
            )}
          </button>

          {/* Messages */}
          {success && (
            <div className="message message--success">
              <CheckCircle size={18} />
              <span>{success}</span>
            </div>
          )}
          {error && (
            <div className="message message--error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
