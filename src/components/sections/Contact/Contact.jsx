
import NeonBorder from "../../ui/NeonBorder";
import "./Contact.css";

function Contact(){

const faqs=[
{
question:"¿Qué tecnologías utilizo?",
answer:"Frontend: React, JavaScript, HTML y CSS. Backend y desarrollo de APIs: Node.js y Express. Datos e infraestructura: PostgreSQL, SQL, Oracle SQL y herramientas de despliegue como Vercel."
},
{
question:"¿Qué tipo de soluciones desarrollo?",
answer:"Desarrollo aplicaciones web modernas, páginas corporativas, sistemas administrativos y soluciones digitales personalizadas. Entre mis proyectos destacan el ERP Acero Total y mi plataforma CMS Full Stack."
},
{
question:"¿Qué tipo de oportunidades busco?",
answer:"Estoy disponible para oportunidades como Full Stack Developer Junior, prácticas profesionales y proyectos freelance donde pueda aportar mis habilidades y seguir creciendo."
},
{
question:"¿Cómo podemos empezar a trabajar?",
answer:"Puedes enviarme un mensaje desde el botón de contacto para conversar sobre una oportunidad laboral, una colaboración o el desarrollo de una solución web."
}
];

return(

<section id="faq" className="contact">

<h2 className="contact-section-title">
Preguntas frecuentes
</h2>

<div className="contact-layout">

<div className="faq">

<h3 className="faq-title">

</h3>

<div className="faq-row">

{
faqs.map((faq,index)=>(

<NeonBorder key={index}>

<div className="faq-item">

<h4>
{faq.question}
</h4>

<p>
{faq.answer}
</p>

</div>

</NeonBorder>

))
}

</div>

</div>

<div id="contact-card" className="contact-container">

<NeonBorder>

<div className="contact-card">

<h3>
¿Tienes un proyecto en mente o buscas sumar talento a tu equipo?
</h3>

<p>
Estoy disponible para oportunidades como
<strong> Full Stack Developer Junior </strong>
y para el desarrollo de soluciones web modernas.
</p>

<a
href="mailto:tu-correo@gmail.com"
className="neon-button primary"
>
Enviar Mensaje
</a>

<div className="contact-links">

<a 
href="#"
className="neon-button"
>
GitHub
</a>

<a 
href="#"
className="neon-button"
>
LinkedIn
</a>

<a 
href="#"
className="neon-button"
>
WhatsApp
</a>

</div>

</div>

</NeonBorder>

</div>

</div>

</section>

);

}

export default Contact;
