import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { getUserById, updateUser } from "../../api/user.api";
import "./ProfilePage.scss";
import { User, Save } from "lucide-react";

const ProfilePage = () => {
    const { auth } = useAuth();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        photoUrl: "",
        bio: "",
        phrase: "",
        name: "", // Read only or editable? User asked for adjustments. I'll make it editable if backend allows. Backend allows name update.
        email: "",
        username: "",
        role: ""
    });
    const [message, setMessage] = useState({ type: "", text: "" });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // Get user ID from localStorage (set by AuthProvider)
                const userId = localStorage.getItem("id");
                
                if (!userId) {
                    console.error("User ID not found in localStorage");
                    setMessage({ type: "error", text: "No se pudo identificar al usuario. Por favor, inicie sesión nuevamente." });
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: "", text: "" });
        
        try {
            const userId = localStorage.getItem("id");
            if (!userId) {
                setMessage({ type: "error", text: "No se pudo identificar al usuario." });
                setSaving(false);
                return;
            }
            
            await updateUser(userId, {
                PhotoUrl: formData.photoUrl,
                Bio: formData.bio,
                Phrase: formData.phrase,
                Name: formData.name
                // Email and Role usually restricted or require special validation
            });
            setMessage({ type: "success", text: "Perfil actualizado correctamente." });
        } catch (error) {
            console.error("Error updating profile:", error);
            setMessage({ type: "error", text: "Error al guardar los cambios." });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8 text-center">Cargando perfil...</div>;

    return (
        <div className="profile-page">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">Mi Perfil</h1>
                <p className="text-gray-500">Administra tu información personal y pública.</p>
            </header>

            {message.text && (
                <div className={`p-4 mb-6 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {message.text}
                </div>
            )}

            <div className="profile-card">
                <div className="profile-image-section">
                    <div className="profile-image">
                        {formData.photoUrl ? (
                            <img src={formData.photoUrl} alt="Profile" onError={(e) => { e.target.onerror = null; e.target.src = ""; }} />
                        ) : (
                            <User size={64} />
                        )}
                    </div>
                </div>

                <form className="profile-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Foto de Perfil (URL)</label>
                        <div className="flex gap-2">
                             <input
                                type="text"
                                name="photoUrl"
                                value={formData.photoUrl}
                                onChange={handleChange}
                                placeholder="https://ejemplo.com/foto.jpg"
                            />
                        </div>
                        <span className="helper-text">Pega una URL de una imagen pública.</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="form-group">
                            <label>Nombre Completo</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label>Usuario</label>
                            <input
                                type="text"
                                value={formData.username}
                                disabled
                                className="bg-gray-100 cursor-not-allowed"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Frase Identificativa</label>
                        <input
                            type="text"
                            name="phrase"
                            value={formData.phrase}
                            onChange={handleChange}
                            placeholder="Una frase que te define..."
                        />
                    </div>

                    <div className="form-group">
                        <label>Biografía</label>
                        <textarea
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            placeholder="Cuéntanos un poco sobre ti..."
                            rows={4}
                        />
                    </div>

                    <div className="form-group">
                        <label>Rol</label>
                        <input
                            type="text"
                            value={formData.role.toUpperCase()}
                            disabled
                            className="bg-gray-100 cursor-not-allowed font-mono text-xs"
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn-save flex items-center gap-2" disabled={saving}>
                            <Save size={18} />
                            {saving ? "Guardando..." : "Guardar Cambios"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProfilePage;
