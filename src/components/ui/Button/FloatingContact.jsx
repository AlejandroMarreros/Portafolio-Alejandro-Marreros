import { safeLink } from "../../Dashboard/CMS/contentUtils";
import { Link } from "react-router-dom";
import { useState } from "react";
import "./FloatingContact.css";

import capibara from "../../../assets/logoNeonCapibara.svg";
import capibaraLogin from "../../../assets/logoCapibaraNeondoble.svg";

import iconWhatsapp from "../../../assets/icons/whatsapp.png";
import iconLinkedin from "../../../assets/icons/linkedin.png";
import iconMail from "../../../assets/icons/mail.png";
import iconGithub from "../../../assets/icons/Git.png";

function FloatingContact({ data }) {
  const [open, setOpen] = useState(false);

  const findUrl = (label, fallback) => data?.links?.find(item => item.label?.toLowerCase() === label)?.url || fallback;
  return (
    <div className="floating-contact">
      {open && (
        <div className="floating-menu">
          <Link to="/login" className="floating-item" onClick={() => setOpen(false)}>
            <img src={capibaraLogin} alt="CMS" />
            <span>CMS</span>
          </Link>

          <a
            href={safeLink(findUrl("whatsapp", "https://wa.me/51935976512"))}
            target="_blank"
            rel="noreferrer"
            className="floating-item"
          >
            <img src={iconWhatsapp} alt="WhatsApp" />
            <span>WhatsApp</span>
          </a>

          <a
            href={safeLink(findUrl("linkedin", "https://www.linkedin.com/in/alejandro-marrero-gonzález-4ba545391"))}
            target="_blank"
            rel="noreferrer"
            className="floating-item"
          >
            <img src={iconLinkedin} alt="LinkedIn" />
            <span>LinkedIn</span>
          </a>

          <a href={safeLink(data?.email ? `mailto:${data.email}` : "mailto:zeusmarruecos@gmail.com")} className="floating-item">
            <img src={iconMail} alt="Correo" />
            <span>Correo</span>
          </a>

          <a
            href={safeLink(findUrl("github", "https://github.com/AlejandroMarreros"))}
            target="_blank"
            rel="noreferrer"
            className="floating-item"
          >
            <img src={iconGithub} alt="GitHub" />
            <span>GitHub</span>
          </a>
        </div>
      )}

      <button
        type="button"
        className={`floating-button ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
      >
        <img src={capibara} alt="Capibara" />
      </button>
    </div>
  );
}

export default FloatingContact;
