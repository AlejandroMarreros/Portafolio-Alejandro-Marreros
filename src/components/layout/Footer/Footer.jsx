import "./Footer.css";

function Footer() {

  const mensajeWhatsApp = "Hola Zeus, vi tu portafolio y quisiera contactarte";

  return (
    <footer className="footer">

      <div className="footer-content">

        <div>
          <h3>
            Zeus Marreros
          </h3>

          <p>
            Full Stack Developer Junior | React | Node.js | PostgreSQL
          </p>
        </div>


        <div className="footer-links">

          <a 
            href="https://github.com/AlejandroMarreros"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>


          <a 
            href="https://www.linkedin.com/in/alejandro-marrero-gonzález-4ba545391"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>


          <a href="mailto:tu-correo@gmail.com">
            Email
          </a>


          <a
            href={`https://wa.me/51935976512?text=${encodeURIComponent(mensajeWhatsApp)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>

        </div>

      </div>


      <div className="footer-bottom">

        <p>
          © 2026 Zeus Marreros. Todos los derechos reservados.
        </p>

        <p>
          Diseñado y desarrollado con React ⚛️
        </p>

      </div>

    </footer>
  );
}

export default Footer;