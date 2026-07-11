import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { GoArrowUpRight } from "react-icons/go";
import "./CardNav.css";
import ModalContacto from "../../layout/Navbar/Contactar/ModalContacto";

const CardNav = ({

  items = [],
  className = "",
  baseColor = "#fff",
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


    gsap.set(nav, {
      height: 60,
      overflow: "hidden"
    });


    gsap.set(cardsRef.current, {
      y: 50,
      opacity: 0
    });


    const tl = gsap.timeline({
      paused: true
    });
    tl.to(nav, {
      height: 500,
      duration: 0.4,
      ease: "power3.out"
    });

    tl.to(cardsRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.4,
      stagger: 0.08,
      ease: "power3.out"
    }, "-=0.1");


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

      tlRef.current.play(0);


    } else {


      setIsHamburgerOpen(false);
      setIsExpanded(false);

      tlRef.current.reverse();

    }

  };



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
              color: menuColor || "#000"
            }}
            onClick={toggleMenu}
          >
            <div className="hamburger-line"></div>
            <div className="hamburger-line"></div>
          </div>


          <button
            type="button"
            className="card-nav-cta-button"
            style={{
              backgroundColor: buttonBgColor || "#111",
              color: buttonTextColor || "#fff"
            }}
            onClick={() => window.open("https://wa.me/51935976512", "_blank")}
          >
            Contactar
          </button>

        </div>  {/* ← este faltaba */}


        <div className="card-nav-content">


          {
            items.map((item, index) => (


              <div
                key={index}
                className="nav-card"
                ref={(el) => cardsRef.current[index] = el}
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
                        href={link.href === "email" ? "#" : link.href}
                        className="nav-card-link"
                        target={link.href?.startsWith("http") ? "_blank" : undefined}
                        rel={link.href?.startsWith("http") ? "noopener noreferrer" : undefined}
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


            ))
          }


        </div>


      </nav>

        {openModal && (
        <ModalContacto
          cerrar={() => setOpenModal(false)}
        />
      )}


    </div>

  );

};


export default CardNav;