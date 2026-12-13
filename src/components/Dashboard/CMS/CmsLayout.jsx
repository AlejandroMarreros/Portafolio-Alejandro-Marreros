import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

import capibaraBackground from "../../../assets/logoNeonCapibara.svg";
import VisualFX from "../../ui/VisualFX";

import "../styles/forms.css";
import "../styles/dashboard.css";
import "./CmsLayout.css";

export default function CmsLayout({
  portfolioData,
  setPortfolioData,
  logout
}) {
  const [menuPath, setMenuPath] = useState(null);
  const location = useLocation();

  const menuOpen = menuPath === location.key;

  const setMenuOpen = (value) => {
    setMenuPath(previous => {
      const current = previous === location.key;
      const next = typeof value === "function"
        ? value(current)
        : value;
      return next ? location.key : null;
    });
  };




  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuPath(null);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () =>
      window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <div className="cms-layout">

      <div
        className="cms-background"
        aria-hidden="true"
      >
        <div className="cms-electric-stage">
          <VisualFX
            variant="logo"
            src={capibaraBackground}
            color="#00eaff"
            glowColor="#0055ff"
            scale={0.8}
            intensity={0.55}
            glow={0.5}
            strands={4}
            speed={1.5}
            interactive={false}
            thickness={0.8}
          />
        </div>
      </div>

      {menuOpen && (
        <button
          className="cms-menu-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Cerrar navegación"
          type="button"
        />
      )}

      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div className="cms-main">

        <Topbar
          logout={logout}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen(value => !value)}
        />

        <main className="cms-content">
          <Outlet
            context={{
              portfolioData,
              setPortfolioData
            }}
          />
        </main>

      </div>

    </div>
  );
}
