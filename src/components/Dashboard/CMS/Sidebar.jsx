import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Fingerprint,
  Compass,
  Rocket,
  UserRound,
  Briefcase,
  Folder,
  Cpu,
  PanelBottom,
  Settings,
  Mail, Images, Trash2,
  X
} from "lucide-react";

import logo from "../../../assets/logoNeonCapibara.svg";
import "../styles/sidebar.css";

const menuItems = [
  ["Dashboard", "/admin", LayoutDashboard],
  ["Identidad", "/admin/identity", Fingerprint],
  ["Navbar", "/admin/navbar", Compass],
  ["Hero", "/admin/hero", Rocket],
  ["Sobre mí", "/admin/about", UserRound],
  ["Experiencia", "/admin/experience", Briefcase],
  ["Proyectos", "/admin/projects", Folder],
  ["Tecnologías", "/admin/technologies", Cpu],
  ["Contacto", "/admin/contact", Mail],
  ["Multimedia", "/admin/media", Images],
  ["Papelera", "/admin/trash", Trash2],
  ["Footer", "/admin/footer", PanelBottom],
  ["Ajustes", "/admin/settings", Settings]
];

export default function Sidebar({ open, onClose }) {
  return (
    <aside
      id="capibara-sidebar"
      className={`cms-sidebar ${open ? "is-open" : ""}`}
    >

      <button
        className="sidebar-close"
        type="button"
        onClick={onClose}
        aria-label="Cerrar menú"
      >
        <X size={24} />
      </button>

      <div className="sidebar-logo">
        <img
          src={logo}
          alt="CAPIBARA-CODEX"
          className="sidebar-brand-logo"
        />
        <h2>CAPIBARA-CODEX</h2>
        <p>ROOT ADMIN</p>
      </div>

      <nav
        className="sidebar-menu"
        aria-label="Navegación administrativa"
      >
        {menuItems.map(([label, path, Icon]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/admin"}
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? "active" : ""}`
            }
          >
            <Icon size={20} />
            <span className="sidebar-label">
              {label}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-system">
        CAPIBARA-CODEX
      </div>

    </aside>
  );
}
