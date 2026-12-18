import SphereLabel from "./SphereLabel";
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
      <div className={`floating-menu ${open ? "is-open" : ""}`} id="capibara-contact-menu" inert={!open} aria-hidden={!open}>
          <a
            href={safeLink(findUrl("whatsapp", "https://wa.me/51935976512"))}
            target="_blank"
            rel="noreferrer"
            className="floating-item r5-social r5-whatsapp" aria-label="WhatsApp"
          >
            <img src={iconWhatsapp} alt="WhatsApp" />
            <SphereLabel>WHATSAPP</SphereLabel>
          </a>

          <a
            href={safeLink(findUrl("linkedin", "https://www.linkedin.com/in/alejandro-marrero-gonzález-4ba545391"))}
            target="_blank"
            rel="noreferrer"
            className="floating-item r5-social r5-linkedin" aria-label="LinkedIn"
          >
            <img src={iconLinkedin} alt="LinkedIn" />
            <SphereLabel>LINKEDIN</SphereLabel>
          </a>

          <a
            href={safeLink(findUrl("github", "https://github.com/AlejandroMarreros"))}
            target="_blank"
            rel="noreferrer"
            className="floating-item r5-social r5-github" aria-label="GitHub"
          >
            <img src={iconGithub} alt="GitHub" />
            <SphereLabel>GITHUB</SphereLabel>
          </a>
          <a href={safeLink(data?.email ? `mailto:${data.email}` : "mailto:zeusmarruecos@gmail.com")} className="floating-item r5-social r5-mail" aria-label="Correo electrónico">
            <img src={iconMail} alt="Correo" />
            <SphereLabel>CORREO</SphereLabel>
          </a>

        </div>

      <button
        type="button"
        className={`floating-button ${open ? "open" : ""}`}
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        aria-controls="capibara-contact-menu"
        aria-label={open ? "Cerrar contactos" : "Contáctame"}
      >
        <img src={capibara} alt="" />
        <SphereLabel>CONTÁCTAME</SphereLabel>
      </button>
      <Link to="/login" className="floating-login" aria-label="Iniciar sesión" onClick={() => setOpen(false)}>
        <img src={capibaraLogin} alt="" />
        <SphereLabel>INICIAR SESIÓN</SphereLabel>
      </Link>
    </div>
  );
}

export default FloatingContact;
