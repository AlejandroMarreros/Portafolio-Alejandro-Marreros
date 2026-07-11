import { useState } from "react";

import "./ModalContacto.css";
import "./ModalBotones.css";
import "./ModalFormulario.css";

import chatIcon from "../../../../assets/icons/chat.png";
import mailIcon from "../../../../assets/icons/mail.png";


const ModalContacto = ({ cerrar }) => {

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    mensaje: `Hola, Zeus. 👋

Estuve visitando tu portafolio y me llamó mucho la atención tu trabajo.

Me gustaría conversar contigo sobre un proyecto y conocer cómo podríamos trabajar juntos.

Te cuento un poco sobre mi idea:

...

Quedo atento(a) a tu respuesta.

¡Muchas gracias!`
  });


  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };


  const mensajeWhatsApp = `¡Hola, Zeus! 👋

Acabo de visitar tu portafolio y me gustó mucho tu trabajo.

Me gustaría conversar contigo sobre un proyecto y conocer cómo podríamos trabajar juntos.

Te cuento un poco sobre mi idea:

...

Cuando tengas un momento, estaré encantado(a) de hablar contigo.

¡Muchas gracias!`;


  const abrirWhatsApp = () => {

    window.open(
      `https://wa.me/51935976512?text=${encodeURIComponent(mensajeWhatsApp)}`,
      "_blank"
    );

    cerrar();

  };


  const enviar = (e) => {

    e.preventDefault();

    const asunto = "Consulta desde mi portafolio";

    window.open(
      `mailto:?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(form.mensaje)}`,
      "_blank"
    );

    cerrar();

  };


  return (

    <div className="modal-overlay">

      <div className="modal">

        <button
          className="close"
          onClick={cerrar}
        >
          ✕
        </button>


        <h2>
          ¡Hablemos de tu proyecto! 🚀
        </h2>


        <p className="modal-descripcion">
          Gracias por visitar mi portafolio.
          Me alegra mucho tenerte aquí.
        </p>


        <p className="modal-descripcion">
          Si tienes una idea, un proyecto,
          necesitas una página web, mejorar una aplicación
          o simplemente quieres hacer una consulta,
          será un gusto conversar contigo.
        </p>


        <p className="modal-descripcion">
          Trabajo con personas, emprendedores y empresas
          ofreciendo soluciones personalizadas y presupuestos
          adaptados al alcance de cada proyecto.
        </p>


        <div className="modal-whatsapp">

          <button
            type="button"
            className="btn-peel btn-whatsapp"
            onClick={abrirWhatsApp}
          >

            <img
              src={chatIcon}
              alt="WhatsApp"
            />

            Continuar por WhatsApp

          </button>


          <small>
            Se abrirá WhatsApp con un mensaje listo para enviar.
            Puedes modificarlo antes de enviarlo.
          </small>

        </div>



        <div className="separador">
          <span>
            o si lo prefieres
          </span>
        </div>



        <div className="email-box">

          <h3>
            Envíame un correo ✉️
          </h3>


          <p className="modal-descripcion">
            Completa el formulario y cuéntame un poco
            sobre tu idea. Responderé lo antes posible.
          </p>



          <form onSubmit={enviar}>


            <input
              type="text"
              name="nombre"
              placeholder="¿Cómo te llamas?"
              value={form.nombre}
              onChange={handleChange}
              required
            />


            <input
              type="email"
              name="email"
              placeholder="tu@correo.com"
              value={form.email}
              onChange={handleChange}
              required
            />


            <textarea
              name="mensaje"
              rows="8"
              value={form.mensaje}
              onChange={handleChange}
              required
            />


            <button
              type="submit"
              className="btn-peel"
            >

              <img
                src={mailIcon}
                alt="Email"
              />

              Enviar mi consulta

            </button>


          </form>

        </div>


      </div>

    </div>

  );

};


export default ModalContacto;