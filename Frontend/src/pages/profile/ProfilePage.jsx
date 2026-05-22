import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../hooks/useAuth";
import { getUserById, updateUser, uploadProfilePhoto } from "../../api/user.api";
import "./ProfilePage.scss";
import { User, Save, Upload, MapPin, Briefcase } from "lucide-react";

const ProfilePage = () => {
    const { auth } = useAuth();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [imageUploading, setImageUploading] = useState(false);

    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        photoUrl: "",
        bio: "",
        phrase: "",
        name: "",
        email: "",
        username: "",
        role: ""
    });
    const [message, setMessage] = useState({ type: "", text: "" });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const userId = localStorage.getItem("id");
                if (!userId) {
                    setMessage({ type: "error", text: "No se pudo identificar al usuario." });
                    setLoading(false);
                    return;
                }

                const data = await getUserById(userId);
                setFormData({
                    photoUrl: data.photoUrl || "",
                    bio: data.bio || "",
                    phrase: data.phrase || "",
                    name: data.name || "",
                    email: data.email || "",
                    username: data.username || "",
                    role: data.role || ""
                });
            } catch (error) {
                console.error("Error fetching profile:", error);
                setMessage({ type: "error", text: "Error al cargar el perfil." });
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [auth]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const userId = localStorage.getItem("id");
        if (!userId) return;

        setImageUploading(true);
        setMessage({ type: "", text: "" });

        try {
            const data = await uploadProfilePhoto(userId, file);
            setFormData(prev => ({ ...prev, photoUrl: data.photoUrl }));
            setMessage({ type: "success", text: "Foto de perfil actualizada correctamente." });
        } catch (error) {
            console.error("Error uploading photo:", error);
            setMessage({ type: "error", text: error.response?.data?.error || "Error al subir la imagen." });
        } finally {
            setImageUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: "", text: "" });

        try {
            const userId = localStorage.getItem("id");
            if (!userId) return;

            await updateUser(userId, {
                PhotoUrl: formData.photoUrl,
                Bio: formData.bio,
                Phrase: formData.phrase,
                Name: formData.name
            });
            setMessage({ type: "success", text: "Perfil actualizado correctamente." });
        } catch (error) {
            console.error("Error updating profile:", error);
            setMessage({ type: "error", text: "Error al guardar los cambios." });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="profile-page-loading flex flex-col items-center justify-center p-20 text-blue-300">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-lg font-semibold animate-pulse">Cargando información fascinante...</p>
        </div>
    );

    return (
        <div className="profile-page-modern">
            {/* Header Banner */}
            <div className="profile-banner">
                <div className="banner-overlay"></div>
            </div>

            <div className="profile-content-wrapper">
                {/* Fixed Action Notifier */}
                {message.text && (
                    <div className={`notification-toast ${message.type}`}>
                        {message.text}
                    </div>
                )}

                <div className="profile-grid">
                    {/* Left Column - ID Card */}
                    <div className="glass-card id-card-section">
                        <div className="avatar-wrapper">
                            <div className="avatar">
                                {formData.photoUrl ? (
                                    <img src={formData.photoUrl} alt="VProfile" onError={(e) => { e.target.onerror = null; e.target.src = ""; }} />
                                ) : (
                                    <User size={64} className="fallback-icon" />
                                )}
                                <div
                                    className="upload-overlay"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <Upload size={24} color="white" />
                                    <span>{imageUploading ? "Subiendo..." : "Cambiar"}</span>
                                </div>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    hidden
                                />
                            </div>
                        </div>

                        <div className="id-info">
                            <h2>{formData.name || "Usuario Sin Nombre"}</h2>
                            <span className="role-badge">{formData.role.toUpperCase()}</span>
                            <p className="phrase-text">"{formData.phrase || "Define tu propia grandeza"}"</p>
                        </div>

                        <div className="id-meta">
                            <div className="meta-item">
                                <Briefcase size={18} />
                                <span>{formData.username}</span>
                            </div>
                            <div className="meta-item">
                                <MapPin size={18} />
                                <span>Synaptica HQ</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Edit Form */}
                    <div className="glass-card form-section">
                        <h3>Información de la Cuenta</h3>
                        <form onSubmit={handleSubmit} className="modern-form">
                            <div className="form-row">
                                <div className="input-group">
                                    <label>Nombre Completo</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Tu nombre real"
                                    />
                                </div>
                                <div className="input-group disabled">
                                    <label>Nombre de Usuario <span className="text-xs text-gray-500">(Inmutable)</span></label>
                                    <input
                                        type="text"
                                        value={formData.username}
                                        disabled
                                        readOnly
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="input-group">
                                    <label>Frase Personal (Mantra)</label>
                                    <input
                                        type="text"
                                        name="phrase"
                                        value={formData.phrase}
                                        onChange={handleChange}
                                        placeholder="Escribe algo que te identifique..."
                                    />
                                </div>
                            </div>

                            <div className="input-group full-width">
                                <label>Biografía / Resumen de Carrera</label>
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    placeholder="Habla sobre tu experiencia, pasiones y habilidades..."
                                    rows={5}
                                />
                            </div>

                            <div className="input-group full-width url-override">
                                <label>¿Prefieres usar una URL externa directa?</label>
                                <input
                                    type="url"
                                    name="photoUrl"
                                    value={formData.photoUrl}
                                    onChange={handleChange}
                                    placeholder="https://imgur.com/tu-foto.jpg"
                                />
                            </div>

                            <div className="form-footer">
                                <button type="submit" className="neon-btn" disabled={saving || imageUploading}>
                                    <Save size={18} />
                                    {saving ? "Guardando Magia..." : "Guardar Cambios"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
