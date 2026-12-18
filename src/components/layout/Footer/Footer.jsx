import SphereLabel from "../../ui/Button/SphereLabel";
import { safeLink } from "../../Dashboard/CMS/contentUtils";
import "./Footer.css";
import iconWhatsapp from "../../../assets/icons/whatsapp.png";
import iconLinkedin from "../../../assets/icons/linkedin.png";
import iconMail from "../../../assets/icons/mail.png";
import iconGithub from "../../../assets/icons/Git.png";
const visual = (label) => {
  const name = String(label || "").toLowerCase();
  if (name.includes("whatsapp")) return ["whatsapp", iconWhatsapp];
  if (name.includes("linkedin")) return ["linkedin", iconLinkedin];
  if (name.includes("github")) return ["github", iconGithub];
  if (/correo|email|e-mail|mail/.test(name)) return ["mail", iconMail];
  return ["default", null];
};
import logoCapibara from "../../../assets/logoNeonCapibara.svg";

const Footer = ({ data, contact }) => {

  // Evita errores si los datos aún no cargan
  if (!data || !data.links || !Array.isArray(data.links)) {
    return null;
  }


  // Mantener los enlaces definidos en el CMS y completar canales desde Contacto.
  const links = [...data.links];
  for (const link of contact?.links || []) {
    const [kind] = visual(link.label);
    if (kind !== "default" && link.url && !links.some(item => visual(item.label)[0] === kind)) links.push(link);
  }
  if (contact?.email && !links.some(item => visual(item.label)[0] === "mail")) {
    links.push({ id: "r5-email", label: "Correo", url: `mailto:${contact.email}` });
  }

  // Buscar WhatsApp
  const whatsappLink = links.find(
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

          {links.map((link, index) => {
            const [kind, icon] = visual(link.label);


            // WhatsApp personalizado
            if (link.label.toLowerCase() === "whatsapp") {

              return (

                <a
                  key={link.id ?? index}
                  className={`r5-social r5-${kind}${icon ? " r51-sphere" : ""}`} aria-label={link.label}
                  href={`https://wa.me/${numeroPhone}?text=${encodeURIComponent(
                    mensajeWhatsApp
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {icon && <img src={icon} alt="" loading="lazy" />}
                  {icon ? <SphereLabel>{kind === "mail" ? "CORREO" : kind.toUpperCase()}</SphereLabel> : <span>{link.label}</span>}
                </a>

              );

            }



            // Otros enlaces
            return (

              <a
                key={link.id ?? index}
                  className={`r5-social r5-${kind}${icon ? " r51-sphere" : ""}`} aria-label={link.label}
                href={safeLink(link.url)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {icon && <img src={icon} alt="" loading="lazy" />}
                  {icon ? <SphereLabel>{kind === "mail" ? "CORREO" : kind.toUpperCase()}</SphereLabel> : <span>{link.label}</span>}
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
