import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";
import "./Header.scss";
import ChangePasswordModal from "../../modals/ChangePasswordModal/ChangePasswordModal";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import { Zap, ChevronDown, LogOut, Key, Home, LayoutGrid, User } from "lucide-react";

const Header = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setShowDropdown(false);
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  const openModal = () => {
    setIsModalOpen(true);
    setShowDropdown(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Detectar scroll para cambiar estilo del header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cerrar dropdown al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const getRoleDisplayName = (role) => {
    switch (role) {
      case "superusuario":
        return "Administrador";
      case "manager":
        return "Supervisor";
      case "empleado":
        return "Empleado";
      default:
        return role;
    }
  };

  const navItems = [
    { path: "/home", label: "Inicio", icon: Home },
    { path: "/app-menu", label: "Módulos", icon: LayoutGrid },
  ];

  return (
    <>
      <header className={`app-header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-content">
          {/* Brand Section */}
          <div className="brand-section" onClick={() => navigate("/home")}>
            <div className="logo-container">
              <Zap className="brand-icon" />
            </div>
            <div className="brand-info">
              <h1 className="brand-title">SYNAPTICA</h1>
              <span className="brand-tag">SGI</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="header-nav">
            {navItems.map((item) => (
              <button
                key={item.path}
                className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
                onClick={() => navigate(item.path)}
              >
                <item.icon size={16} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Right Section */}
          <div className="header-right">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* User Section */}
            {auth && (
              <div className="user-section" ref={dropdownRef}>
                <div className="user-profile" onClick={toggleDropdown}>
                  <div className="user-avatar styled-avatar">
                    {(auth.uniqueName || "U").charAt(0).toUpperCase()}
                  </div>
                  <div className="user-details">
                    <span className="user-name">
                      {auth.uniqueName || "Usuario"}
                    </span>
                    <span className="user-role">
                      {getRoleDisplayName(auth.role)}
                    </span>
                  </div>
                  <ChevronDown
                    className={`dropdown-arrow ${showDropdown ? "rotated" : ""}`}
                    size={16}
                  />
                </div>

                {showDropdown && (
                  <div className="user-dropdown">
                    <div className="dropdown-header">
                      <div className="dropdown-user-info">
                        <span className="dropdown-name">
                          {auth.uniqueName || "Usuario"}
                        </span>
                        <span className="dropdown-role">
                          {getRoleDisplayName(auth.role)}
                        </span>
                      </div>
                    </div>

                    <div className="dropdown-divider"></div>

                    <button
                      className="dropdown-item"
                      onClick={() => {
                        navigate("/profile");
                        setShowDropdown(false);
                      }}
                    >
                      <User size={16} />
                      <span>Mi Perfil</span>
                    </button>

                    <div className="dropdown-divider"></div>

                    <button className="dropdown-item" onClick={openModal}>
                      <Key size={16} />
                      <span>Cambiar Contraseña</span>
                    </button>

                    <div className="dropdown-divider"></div>

                    <button
                      className="dropdown-item logout-item"
                      onClick={handleLogout}
                    >
                      <LogOut size={16} />
                      <span>Cerrar Sesión</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {isModalOpen && <ChangePasswordModal onClose={closeModal} />}
    </>
  );
};

export default Header;
