import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, LogOut } from "lucide-react";

import "../styles/topbar.css";

export default function Topbar({
  logout,
  onToggleMenu,
  menuOpen
}) {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  const cerrarSesion = async () => {
    if (busy) return;

    setBusy(true);

    try {
      await logout();
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Error cerrando sesión:", error);
      alert(error.message || "No se pudo cerrar sesión");
    } finally {
      setBusy(false);
    }
  };

  return (
    <header className="cms-topbar">

      <div className="topbar-left">

        <button
          type="button"
          className="cms-menu-toggle"
          onClick={onToggleMenu}
          aria-label="Abrir navegación"
          aria-expanded={menuOpen}
          aria-controls="capibara-sidebar"
        >
          <Menu size={24} />
        </button>

        <div className="topbar-brand">
          <h1>CAPIBARA-CODEX</h1>
          <span>SYSTEM CONTROL PANEL</span>
        </div>

      </div>

      <div className="topbar-right">

        <div className="admin-status">
          <span className="status-dot" />
          <span>ROOT ADMIN</span>
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={cerrarSesion}
          disabled={busy}
          aria-label="Cerrar sesión"
        >
          <LogOut size={20} />
          <span>{busy ? "SALIENDO..." : "CERRAR SESIÓN"}</span>
        </button>

      </div>

    </header>
  );
}
