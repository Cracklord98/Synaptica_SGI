import PropTypes from "prop-types";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../../hooks/useTheme";
import "./ThemeToggle.scss";

const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      className={`theme-toggle ${className}`}
      onClick={toggleTheme}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={isDark ? "Modo claro" : "Modo oscuro"}
    >
      <div className="toggle-track">
        <div className={`toggle-thumb ${isDark ? "dark" : "light"}`}>
          {isDark ? <Moon size={14} /> : <Sun size={14} />}
        </div>
        <Sun size={12} className="icon-sun" />
        <Moon size={12} className="icon-moon" />
      </div>
    </button>
  );
};

ThemeToggle.propTypes = {
  className: PropTypes.string,
};

export default ThemeToggle;
