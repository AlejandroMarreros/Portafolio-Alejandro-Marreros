import { safeLink } from "../../Dashboard/CMS/contentUtils";
import "./Footer.css";
import logoCapibara from "../../../assets/logoNeonCapibara.svg";

const Footer = ({ data }) => {

  // Evita errores si los datos aún no cargan
  if (!data || !data.links || !Array.isArray(data.links)) {
    return null;
  }


  // Buscar WhatsApp
  const whatsappLink = data.links.find(
    (link) => link.label.toLowerCase() === "whatsapp"
  );


  // Obtener número
  const numeroPhone = whatsappLink
    ? whatsappLink.url.split("/").pop()
    : "51935976512";


  // Mensaje WhatsApp
  const mensajeWhatsApp = `¡Hola, Zeus! 👋

Acabo de visitar tu portafolio y me gustó mucho tu trabajo.

Me gustaría conversar contigo sobre un proyecto y conocer cómo podríamos trabajar juntos.

Te cuento un poco sobre mi idea:
...

Quedo atento(a) a tu respuesta.

¡Muchas gracias!`;





  return (
    <footer className="footer">

      <div className="footer-content">


        {/* Información personal */}
        <div className="footer-brand">

          <h3>
            {data.title}
          </h3>


          <p className="footer-subtitle">
            {data.subtitle}
          </p>

        </div>



        {/* Enlaces */}
        <div className="footer-links">

          {data.links.map((link) => {


            // WhatsApp personalizado
            if (link.label.toLowerCase() === "whatsapp") {

              return (

                <a
                  key={link.id}
                  href={`https://wa.me/${numeroPhone}?text=${encodeURIComponent(
                    mensajeWhatsApp
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>

              );

            }



            // Otros enlaces
            return (

              <a
                key={link.id}
                href={safeLink(link.url)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>

            );

          })}

        </div>



        {/* Parte inferior */}
        <div className="footer-bottom">


          <p className="footer-branding">

            © {new Date().getFullYear()} {data.copyright || data.title} ||

            <span className="capibara-brand">

              CAPIBARA-CODEX

              <img
                src={data.logo || logoCapibara}
                alt="Capibara Codex"
              />

            </span>

            . Todos los derechos reservados.

          </p>

        </div>


      </div>


    </footer>
  );
};


export default Footer;
