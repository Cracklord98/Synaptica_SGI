import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { NO_HEADER_ROUTES, FULL_WIDTH_ROUTES } from "../../../config/layoutRoutes";
import "./Layout.scss";

/**
 * Layout principal de la aplicación.
 * Usa la configuración centralizada de `layoutRoutes.js`
 * para decidir qué mostrar en cada ruta.
 */
const Layout = ({ children }) => {
  const { pathname } = useLocation();

  const showHeader = !NO_HEADER_ROUTES.includes(pathname);
  const isFullWidth = FULL_WIDTH_ROUTES.includes(pathname);

  return (
    <div className="app-container">
      {showHeader && <Header />}
      <main className={`app-content ${showHeader ? "" : "no-header"}`}>
        <div className={`page-container ${isFullWidth ? "full-width" : ""}`}>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
