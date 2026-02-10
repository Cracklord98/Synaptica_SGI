import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import "./Layout.scss";

const Layout = ({ children }) => {
  const location = useLocation();
  const isHomePage = location.pathname === "/home";
  const isFullWidth =
    location.pathname === "/home" || location.pathname === "/app-menu";

  return (
    <div className="app-container">
      {!isHomePage && <Header />}
      <main className={`app-content ${isHomePage ? "no-header" : ""}`}>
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
