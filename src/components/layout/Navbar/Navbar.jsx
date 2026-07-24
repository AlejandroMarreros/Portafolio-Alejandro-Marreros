import CardNav from "../../ui/CardNav/CardNav";
import "./Navbar.css";


const Navbar = ({ abrirContacto, abierto, setAbierto }) => {


  const mensajeWhatsApp = `¡Hola, Zeus! 👋

Acabo de visitar tu portafolio y me gustó mucho tu trabajo.

Me gustaría conversar contigo sobre un proyecto y conocer cómo podríamos trabajar juntos.

Te cuento un poco sobre mi idea:

...

Quedo atento(a) a tu respuesta.

¡Muchas gracias!`;



  const abrirModal = () => {

    setAbierto(false);

    abrirContacto();

  };




  const items = [

    {
      label: "Inicio",
      bgColor: "#111",
      textColor: "#fff",
      links: [
        {
          label: "Home",
          href: "#home"
        }
      ]
    },


    {
      label: "Sobre mí",
      bgColor: "#1B1722",
      textColor: "#fff",
      links: [
        {
          label: "About",
          href: "#about"
        }
      ]
    },

    {
      label: " Experiencia",
      bgColor: "#2F293A",
      textColor: "#fff",
      links: [
        {
          label: "Experience",
          href: "#experience"
        }
      ]
    },
    


    {
      label: "Proyectos",
      bgColor: "#2F293A",
      textColor: "#fff",
      links: [
        {
          label: "Projects",
          href: "#projects"
        }
      ]
    },

    {
      label: "Preguntas frecuentes",
      bgColor: "#111",
      textColor: "#fff",
      links: [
        {
          label: "FAQ",
          href: "#faq"
        }
      ]
    }
    ,


    {
      label: "Contacto",
      bgColor: "#111",
      textColor: "#fff",
      links: [

        {
          label: "GitHub",
          href: "https://github.com/AlejandroMarreros"
        },


        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/alejandro-marrero-gonzález-4ba545391?utm_source=share_via&utm_content=profile&utm_medium=member_android"
        },


        {
          label: "Computrabajo",
          href: "https://candidato.pe.computrabajo.com/candidate/home"
        },


        {
          label: "Email",
          href: "#",
          onClick: (e) => {
            e.preventDefault();
            abrirModal();
          }
        },


        {
          label: "WhatsApp",
          href:
            `https://wa.me/51935976512?text=${encodeURIComponent(
              mensajeWhatsApp
            )}`
        },


        {
          label: "Vercel",
          href: "https://vercel.com/alejandromarreros-projects"
        }

      ]
    }

  ];


return (
  <CardNav
    items={items}
    baseColor="#fff"
    menuColor="#000"
    buttonBgColor="#111"
    buttonTextColor="#fff"
    abierto={abierto}
    setAbierto={setAbierto}
    logoUrl="/src/assets/logoCapibaraNeondoble.svg" // Modifica esto dinámicamente usando tu estado
  />
);


};


export default Navbar;