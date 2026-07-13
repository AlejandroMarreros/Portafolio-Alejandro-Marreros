import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { GoArrowUpRight } from "react-icons/go";
import "./CardNav.css";
import ModalContacto from "../../layout/Navbar/Contactar/ModalContacto";
import NeonBorder from "../NeonBorder/NeonBorder";

const CardNav = ({
  items = [],
  className = "",
  baseColor = "#000",
  menuColor,
  buttonBgColor,
  buttonTextColor
}) => {

  const [openModal, setOpenModal] = useState(false);
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const navRef = useRef(null);
  const cardsRef = useRef([]);
  const tlRef = useRef(null);


  const createTimeline = () => {

    const nav = navRef.current;

    if (!nav) return null;


    const content = nav.querySelector(".card-nav-content");


    gsap.set(nav, {
      height: 60,
      overflow: "hidden"
    });


    gsap.set(cardsRef.current, {
      y: 40,
      opacity: 0
    });



    const tl = gsap.timeline({
      paused: true
    });



    tl.to(nav, {
      height: content.scrollHeight + 60,
      duration: 0.45,
      ease: "power3.out"
    });



    tl.to(
      cardsRef.current,
      {
        y: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.08,
        ease: "power3.out"
      },
      "-=.15"
    );


    return tl;

  };



  useLayoutEffect(() => {

    tlRef.current = createTimeline();


    return () => {

      tlRef.current?.kill();

    };


  }, [items]);




  const toggleMenu = () => {


    if (!tlRef.current) return;



    if (!isExpanded) {


      setIsHamburgerOpen(true);

      setIsExpanded(true);


      requestAnimationFrame(() => {

        tlRef.current.play(0);

      });


    } else {


      setIsHamburgerOpen(false);

      setIsExpanded(false);


      tlRef.current.reverse();


    }


  };



  const normalCards = items.slice(0, -1);

  const contactCard = items.at(-1);



  return (

    <div className={`card-nav-container ${className}`}>



      <nav
        ref={navRef}
        className={`card-nav ${isExpanded ? "open" : ""}`}
        style={{
          "--nav-color": baseColor
        }}
      >



        <div className="card-nav-top">



          <div
            className={`hamburger-menu ${isHamburgerOpen ? "open" : ""}`}
            style={{
              color: menuColor || "#00eaff"
            }}
            onClick={toggleMenu}
          >

            <div className="hamburger-line"/>
            <div className="hamburger-line"/>
            <div className="hamburger-line"/>

          </div>




          <button

            className="card-nav-cta-button"

            style={{
              backgroundColor: buttonBgColor || "#00eaff",
              color: buttonTextColor || "#000"
            }}

            onClick={() => {


              const mensaje = `¡Hola, Zeus! 👋

Acabo de visitar tu portafolio y me interesa conocer más sobre tu trabajo.

He visto tus proyectos, experiencia y habilidades como desarrollador.

Me gustaría conversar contigo sobre una posible colaboración o proyecto.

Quedo atento(a) a tu respuesta.

¡Muchas gracias!`;



              window.open(
                `https://wa.me/51935976512?text=${encodeURIComponent(mensaje)}`,
                "_blank"
              );


            }}

          >

            Contactar

          </button>



        </div>






        <div className="card-nav-content">



          <div className="card-nav-left">



            {
              normalCards.map((item, index) => (


                <NeonBorder key={index}>


                  <div

                    className="nav-card"

                    ref={(el) => {
                      cardsRef.current[index] = el;
                    }}

                    style={{
                      backgroundColor: item.bgColor,
                      color: item.textColor
                    }}

                  >


                    <div className="nav-card-label">

                      {item.label}

                    </div>





                    <div className="nav-card-links">


                      {
                        item.links?.map((link, i) => (


                          <a

                            key={i}

                            href={
                              link.href === "email"
                                ? "#"
                                : link.href
                            }

                            className="nav-card-link"

                            target={
                              link.href?.startsWith("http")
                                ? "_blank"
                                : undefined
                            }

                            rel="noopener noreferrer"


                            onClick={(e) => {

                              if (link.href === "email") {

                                e.preventDefault();

                                setOpenModal(true);

                              }

                            }}

                          >


                            <GoArrowUpRight />

                            {link.label}


                          </a>


                        ))
                      }



                    </div>



                  </div>



                </NeonBorder>


              ))
            }



          </div>







          {
            contactCard && (


              <NeonBorder>


                <div

                  className="nav-card contact-card"

                  ref={(el) => {
                    cardsRef.current[items.length - 1] = el;
                  }}

                  style={{
                    backgroundColor: contactCard.bgColor,
                    color: contactCard.textColor
                  }}

                >


                  <div className="nav-card-label">

                    {contactCard.label}

                  </div>





                  <div className="nav-card-links">


                    {
                      contactCard.links?.map((link, i) => (


                        <a

                          key={i}

                          href={link.href}

                          className="nav-card-link"

                        >


                          <GoArrowUpRight />

                          {link.label}


                        </a>


                      ))
                    }



                  </div>



                </div>



              </NeonBorder>


            )
          }





        </div>



      </nav>





      {
        openModal &&

        <ModalContacto

          cerrar={() => setOpenModal(false)}

        />

      }



    </div>

  );

};


export default CardNav;